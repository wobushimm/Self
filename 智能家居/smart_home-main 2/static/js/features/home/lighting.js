export const LIGHT = "light.living_room";

export function resolveOnLevel(brightness, rememberedSetting) {
  const level = Number(brightness);
  if (level > 0) return Math.min(100, Math.round(level));
  const remembered = Number(rememberedSetting);
  return remembered > 0 ? Math.min(100, Math.round(remembered)) : 80;
}

export function createLighting({ api, queue, timers = globalThis, onSubmitted = async () => {}, onError = () => {}, debounceMs = 220 }) {
  let timer = null, version = 0, desiredPower = null;
  const canAdjust = () => !(desiredPower === "off" && queue.pending(LIGHT));
  const send = body => queue.run(LIGHT, () => api.post("/api/services/light/set", body));

  async function setPower(power, level) {
    timers.clearTimeout(timer); timer = null;
    const current = ++version;
    desiredPower = power;
    try {
      await send({ power, brightness: level });
    } catch (error) {
      if (current === version) desiredPower = null;
      throw error;
    }
    if (current !== version) return false;
    desiredPower = null;
    await onSubmitted(power === "on" ? "开灯命令已提交，等待 A 板执行" : "关灯命令已提交，等待 A 板执行");
    return true;
  }

  function slide(value) {
    timers.clearTimeout(timer); timer = null;
    if (!canAdjust()) return false;
    const brightness = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
    const current = ++version;
    timer = timers.setTimeout(async () => {
      timer = null;
      if (current !== version || !canAdjust()) return;
      try {
        await send({ power: brightness > 0 ? "on" : "off", brightness });
        if (current !== version) return;
        desiredPower = null;
        await onSubmitted(brightness > 0 ? `亮度 ${brightness}% 已提交` : "亮度 0%：关灯命令已提交");
      } catch (error) { onError(error); }
    }, debounceMs);
    return true;
  }

  async function restoreAuto() {
    timers.clearTimeout(timer); timer = null;
    version += 1; desiredPower = null;
    await queue.run(LIGHT, () => api.post("/api/hardware/automation/light", {}));
    await onSubmitted("已提交恢复自动亮度命令");
  }

  return {
    setPower, slide, restoreAuto, canAdjust,
    idle: () => timer === null && !queue.pending(LIGHT),
    cancel() { timers.clearTimeout(timer); timer = null; version += 1; },
  };
}
