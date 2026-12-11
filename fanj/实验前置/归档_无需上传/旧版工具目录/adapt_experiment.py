"""Run in the cloned DMI-GNN root; expects the supplied preprocess.py there.

Creates preprocess_ready.py; backs up and adapts main.py/build_graph.py/model.py.
Run check_data.py after preprocessing, before building graphs or training.
"""
from pathlib import Path


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise RuntimeError('Source differs from the inspected version: ' + old[:90])
    return text.replace(old, new, 1)


root = Path.cwd()
source = (root / 'preprocess.py').read_text()
source = replace_once(source, 'reader = csv.DictReader(f, delimiter=\',\')', '''# Accept raw Yoochoose with no header, or the named header expected originally.
        first = next(csv.reader(f))
        f.seek(0)
        if first[:3] == ['session_id', 'timestamp', 'item_id']:
            reader = csv.DictReader(f, delimiter=',')
        else:
            if len(first) != 4 or 'T' not in first[1]:
                raise ValueError('Expected Yoochoose: session_id,timestamp,item_id,category')
            reader = csv.DictReader(f, fieldnames=['session_id', 'timestamp', 'item_id', 'category'])''')
# Same exact augmented tail as the provided script, without building all prefixes.
source = replace_once(source,
    'tr_seqs, tr_dates, tr_labs, tr_ids = process_seqs(tra_seqs, tra_dates)',
    '''if opt.dataset == 'yoochoose':
    sample_total = sum(len(seq) - 1 for seq in tra_seqs)
    keep = sample_total // 64
    if keep < 1:
        raise ValueError('Not enough training examples for 1/64')
    skip = sample_total - keep
    tr_seqs, tr_dates, tr_labs, tr_ids = [], [], [], []
    for sid, (seq, date) in enumerate(zip(tra_seqs, tra_dates)):
        count = len(seq) - 1
        if skip >= count:
            skip -= count
            continue
        for i in range(skip + 1, len(seq)):
            tr_seqs.append(seq[:-i])
            tr_labs.append(seq[-i])
            tr_dates.append(date)
            tr_ids.append(sid)
        skip = 0
    print('Full augmented training count:', sample_total, 'Retained:', keep)
else:
    tr_seqs, tr_dates, tr_labs, tr_ids = process_seqs(tra_seqs, tra_dates)''')
start = source.index("elif opt.dataset == 'yoochoose':\n    if not os.path.exists('yoochoose1_4'):")
end = source.index('\nelse:\n', start)
source = source[:start] + '''elif opt.dataset == 'yoochoose':
    os.makedirs('yoochoose1_64', exist_ok=True)
    pickle.dump(tra, open('yoochoose1_64/train.txt', 'wb'))
    pickle.dump(tes, open('yoochoose1_64/test.txt', 'wb'))
    pickle.dump(tra_seqs[tr_ids[0]:], open('yoochoose1_64/all_train_seq.txt', 'wb'))
''' + source[end:]
(root / 'preprocess_ready.py').write_text(source)

changes = {}
for filename, variable in [('main.py', 'num_node'), ('build_graph.py', 'num')]:
    p = root / filename
    text = p.read_text()
    if '# KT3-Zyn adaptation' in text:
        print(filename, 'already adapted')
        continue
    old = "    else:\n        raise Exception('Unknown Dataset!')" if filename == 'main.py' else "else:\n    raise Exception('Unknown Dataset!')"
    indent = '    ' if filename == 'main.py' else ''
    new = (
        indent + "elif opt.dataset in ('diginetica', 'yoochoose1_64'):  # KT3-Zyn adaptation\n"
        + indent + '    import json\n'
        + indent + "    with open('datasets/' + opt.dataset + '/metadata.json') as f:\n"
        + indent + '        metadata = json.load(f)\n'
        + indent + '    ' + variable + " = metadata['num_node']\n"
        + (indent + "    opt.max_len = metadata['max_input_length']\n" if filename == 'main.py' else '')
        + old
    )
    text = replace_once(text, old, new)
    if filename == 'main.py':
        text = replace_once(text, '        bad_counter += 1 - flag', '        bad_counter = 0 if flag else bad_counter + 1')
        text = replace_once(text, '        cov = cov * 100 / (num_node - 1)', '''        cov = cov * 100 / (num_node - 1)
        import csv
        os.makedirs('results/' + opt.dataset, exist_ok=True)
        metrics_path = 'results/' + opt.dataset + '/metrics.csv'
        with open(metrics_path, 'w' if epoch == 0 else 'a', newline='') as f:
            writer = csv.writer(f)
            if epoch == 0:
                writer.writerow(['epoch', 'Recall@20_percent', 'MRR@20_percent', 'Cov@20_percent'])
            writer.writerow([epoch, hit, mrr, cov])
        if mrr >= best_result[1]:
            torch.save({'model_state_dict': model.state_dict(),
                        'options': vars(opt), 'num_node': num_node,
                        'epoch': epoch, 'recall20': hit, 'mrr20': mrr},
                       'results/' + opt.dataset + '/best_mrr.pt')''')
    changes[p] = text

p = root / 'model.py'
text = p.read_text()
if '# KT3-Zyn adaptation' not in text:
    text = replace_once(text, 'self.pos_embedding = nn.Embedding(200, self.dim)',
                        "self.pos_embedding = nn.Embedding(max(200, getattr(opt, 'max_len', 200)), self.dim)  # KT3-Zyn adaptation")
    text = replace_once(text, '        total_loss += loss', '        total_loss += loss.item()')
    text = replace_once(text, '        targets, (scores, _, sum_scores) = forward(model, data)',
                        '        with torch.no_grad():\n            targets, (scores, _, sum_scores) = forward(model, data)')
    changes[p] = text

for path, text in changes.items():
    backup = path.with_suffix(path.suffix + '.original')
    if not backup.exists():
        backup.write_text(path.read_text())
    path.write_text(text)
print('Adaptation complete. Original preprocess.py preserved.')
