"""Build the follow-up review page from profiles displayed in the original blind review."""

import html
import random
import re
import unicodedata
from difflib import SequenceMatcher
from pathlib import Path

from human_review import LABELS, OUT, RESULTS, ROOT, read, save

DEST = OUT / "no_match_five"


def norm(s):
    return unicodedata.normalize("NFKC", html.unescape(s)).casefold().strip()


def name(profile):
    return norm(re.search(r"<strong>(.*?)</strong>", profile, re.S)[1])


def main():
    initial = read(OUT / "no_match_four.json")
    if initial["included_groups"] != 10:
        raise ValueError("Expected the complete four-candidate batch")
    manifest = read(OUT / "scoring_key.json")
    pools = read(RESULTS / "weibo_training_v1/splits.json")["test_pools"]
    page = (OUT / "review.html").read_text()
    sections = re.findall(r"<section>.*?</section>", page, re.S)
    rng = random.Random(20261208)
    targets, groups = {}, {}
    for idx, seed in enumerate(rng.sample(sorted(pools, key=int), 10)):
        group = f"WEIBO-{idx+1:02}"
        section = sections[idx]
        original = pools[seed][:]
        rng.shuffle(original)
        source = re.search(r"<p>源账号<br>(.*?)</p>", section, re.S)[1]
        candidate_profiles = re.findall(r'<tr data-id="([^"]+)"><td>[A-E]</td><td>(.*?)</td>',
                                        section, re.S)
        if [key for key, _ in candidate_profiles] != manifest[group]["ids"]:
            raise ValueError(f"Candidate IDs do not match original review for {group}")
        for row_id, (_, profile) in zip(original, candidate_profiles):
            if row_id in targets and targets[row_id] != profile:
                raise ValueError(f"Inconsistent archived display for candidate row {row_id}")
            targets[row_id] = profile
        if group in initial["cases"]:
            groups[group] = (seed, source, set(original))
    options = "".join(f'<option value="{key}">{value}</option>' for key, value in LABELS.items())
    rendered, key, used = [], {}, set()
    for i, (group, (seed, source, original)) in enumerate(groups.items(), 1):
        eligible = set(targets) - original - used
        if not eligible:
            raise ValueError(f"No unused eligible target for {group}")
        src = name(source)
        candidate = min(eligible, key=lambda k: (
            -SequenceMatcher(None, src, name(targets[k]), autojunk=False).ratio(), k))
        assert str(candidate) in pools and candidate != int(seed)
        used.add(candidate)
        item = f"FIVE-{i:02}"
        key[item] = dict(original_group=group, seed_row=int(seed), candidate_row=candidate)
        rendered.append(
            f'<section><h2>微博 × 小红书 · {item}</h2><p>源账号<br>{source}</p>'
            '<table><thead><tr><th>新增候选</th><th>判定</th><th>证据或缺失原因</th></tr></thead>'
            f'<tbody><tr data-id="{item}"><td>{targets[candidate]}</td>'
            f'<td><select aria-label="{item} 判定"><option value="">待核验</option>{options}</select></td>'
            f'<td><textarea aria-label="{item} 证据" rows="2"></textarea></td></tr>'
            '</tbody></table></section>'
        )
    template = (ROOT / "human_review_template.html").read_text()
    template = template.replace("跨平台账号人工核验", "五候选补充核验")
    template = template.replace("每组有一个源账号和五个随机排序的候选。",
                                "本页只展示每组新加入的一个候选，共十对。")
    template = template.replace("组内可以有零个或多个匹配。", "")
    template = template.replace("human_review_labels.json", "human_review_five_labels.json")
    DEST.mkdir(parents=True, exist_ok=True)
    save(DEST / "scoring_key.json", key)
    (DEST / "review.html").write_text(template.replace("<!--GROUPS-->", "\n".join(rendered)),
                                     encoding="utf-8")
    print(f"{len(key)} new pairs and {len(used)} distinct target accounts")


if __name__ == "__main__":
    main()
