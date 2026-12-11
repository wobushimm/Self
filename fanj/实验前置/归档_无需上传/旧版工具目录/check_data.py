"""Run from the repository root after preprocessing. No third-party packages."""
import json
import pickle
from pathlib import Path

for name in ['diginetica', 'yoochoose1_64']:
    folder = Path('datasets') / name
    with (folder / 'train.txt').open('rb') as f:
        train = pickle.load(f)
    with (folder / 'test.txt').open('rb') as f:
        test = pickle.load(f)
    with (folder / 'all_train_seq.txt').open('rb') as f:
        sessions = pickle.load(f)
    maximum = 0
    max_length = 0
    for inputs, labels in [train, test]:
        assert len(inputs) == len(labels) > 0, name
        for seq, target in zip(inputs, labels):
            assert seq and min(seq) >= 1 and target >= 1
            maximum = max(maximum, max(seq), target)
            max_length = max(max_length, len(seq))
    for seq in sessions:
        assert len(seq) >= 2 and min(seq) >= 1
        maximum = max(maximum, max(seq))
    assert maximum >= 20
    metadata = dict(dataset=name, train_samples=len(train[0]),
                    test_samples=len(test[0]), graph_sessions=len(sessions),
                    num_node=maximum + 1, max_input_length=max_length)
    (folder / 'metadata.json').write_text(json.dumps(metadata, indent=2))
    print(json.dumps(metadata, indent=2))
