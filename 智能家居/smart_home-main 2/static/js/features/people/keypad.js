import { createScope } from "../../core/lifecycle.js";
import { setBusy, setText, setTone } from "../../core/dom.js";

export const PASSWORD_PATTERN = /^[0-9]{6}$/;
export const UNCONFIRMED = "结果未确认，请用键盘核对新密码；系统不会自动重试";
const IDLE_TEXT = "输入当前密码和两次新密码（均为 6 位数字），A 板验证后保存，断电保留。";
const UNAVAILABLE_TEXT = "需要连接支持改密的 A 板";

export function keypadReady(hardware) {
  const adapter = hardware?.adapter;
  return Boolean(adapter?.name === "arduino-uno-a" && adapter.available && adapter.capabilities?.keypad_password_change === true);
}

export function validatePasswords(oldPassword, newPassword, confirmation) {
  if (![oldPassword, newPassword, confirmation].every(value => typeof value === "string" && PASSWORD_PATTERN.test(value))) {
    return "密码必须为 6 位数字";
  }
  if (newPassword !== confirmation) return "两次输入的新密码不一致";
  return null;
}

export function keypadErrorText(error) {
  if (!error?.status || error.status === 504 || error.uncertain) return UNCONFIRMED;
  if (error.detail && [409, 413, 422, 503].includes(error.status)) return String(error.detail);
  return "密码修改请求被拒绝";
}

export function createKeypad({ dom, api, ui, store }) {
  const $ = dom.$;
  const form = $("#keypadForm"), button = $("#keypadSubmit"), status = $("#keypadStatus");
  const inputs = [$("#keypadOld"), $("#keypadNew"), $("#keypadConfirm")];
  const bindings = createScope();
  let scope = null, busy = false, message = null;

  const clear = () => inputs.forEach(input => { if (input) input.value = ""; });

  function render() {
    const ready = keypadReady(store.get().hardware);
    const disabled = busy || !ready || !scope?.active;
    if (button) { button.disabled = disabled; setBusy(button, busy); }
    inputs.forEach(input => { if (input) input.disabled = disabled; });
    const [text, tone] = message || (ready ? [IDLE_TEXT, "muted"] : [UNAVAILABLE_TEXT, "muted"]);
    setTone(status, "status-line", tone);
    setText(status, text);
  }

  async function submit(event) {
    event?.preventDefault();
    if (busy || !scope?.active) return;
    if (!keypadReady(store.get().hardware)) { message = [UNAVAILABLE_TEXT, "warning"]; render(); return; }
    const [oldPassword, newPassword, confirmation] = inputs.map(input => input?.value ?? "");
    const invalid = validatePasswords(oldPassword, newPassword, confirmation);
    if (invalid) { message = [invalid, "danger"]; render(); return; }
    const active = scope;
    busy = true; clear();
    message = ["正在等待 A 板验证并保存，请勿重复提交…", "info"]; render();
    try {
      const result = await api.post("/api/hardware/keypad/password", { old_password: oldPassword, new_password: newPassword });
      if (scope !== active || !active.active) return;
      if (result?.result !== "succeeded") throw Object.assign(new Error(UNCONFIRMED), { uncertain: true });
      message = ["A 板已保存新密码，断电后仍有效；请用键盘测试。", "success"];
      ui.toast.success("键盘密码已修改");
    } catch (error) {
      if (scope !== active || !active.active) return;
      const text = keypadErrorText(error);
      message = [text, text === UNCONFIRMED ? "warning" : "danger"];
      ui.toast.show(text, text === UNCONFIRMED ? "warning" : "danger");
    } finally {
      clear(); busy = false;
      render();
    }
  }

  bindings.listen(form, "submit", submit);
  bindings.listen(form, "input", () => { if (message && message[1] === "danger") { message = null; render(); } });

  function leave() {
    scope?.stop(); scope = null; message = null; busy = false;
    clear(); render();
  }
  return {
    submit,
    enter() {
      leave();
      scope = createScope();
      scope.add(store.subscribe(() => { if (scope?.active && !busy) render(); }));
      render();
    },
    leave,
    dispose() { leave(); bindings.stop(); },
    get busy() { return busy; },
  };
}
