#!/usr/bin/env bash
# Pull the individual Hugeicons Animated components named in the supplied guide.
# The shadcn CLI performs placement/alias rewriting, so after install this script restores each icon
# byte-for-byte from the upstream GitHub source file. SVG path geometry remains untouched.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 - <<'PY'
import json, pathlib, subprocess, sys, urllib.request
config_path = pathlib.Path('components.json')
config = json.loads(config_path.read_text())
root = 'src/modules/hugeicons-animated'
groups = {
    'navigation': ['arrow-left-02', 'arrow-down-02', 'chevron-down', 'external-link', 'menu-01'],
    'notifications-feedback': ['notification-03', 'alert-circle', 'circle-check', 'information-circle', 'sparkles'],
    'actions': ['copy-01', 'clipboard-paste', 'delete-02', 'download-01', 'share-08'],
    'application-controls': ['refresh', 'loading-03', 'search-01', 'settings-01', 'play', 'pause'],
    'accounts-communication': ['user-add-01', 'login-01', 'logout-01', 'mail-01', 'message-01'],
}
for group, names in groups.items():
    config['aliases']['ui'] = f'{root}/{group}'
    config_path.write_text(json.dumps(config, indent=2) + '\n')
    cmd = ['npx', '--yes', 'shadcn@latest', 'add', '-y'] + [f'@hugeicons-animated/{name}' for name in names]
    print(f'\n== Pulling {group}: {len(names)} individual components ==', flush=True)
    result = subprocess.run(cmd)
    if result.returncode:
        sys.exit(result.returncode)
    for name in names:
        url = f'https://raw.githubusercontent.com/enesgules/hugeicons-animated/main/icons/{name}.tsx'
        source = urllib.request.urlopen(url, timeout=30).read()
        (pathlib.Path(root) / group / f'{name}.tsx').write_bytes(source)
        print(f'  restored exact upstream source: {name}.tsx', flush=True)
config['aliases']['ui'] = root
config_path.write_text(json.dumps(config, indent=2) + '\n')
print('\nInstalled and source-restored all 26 components in 5 groups.')
PY
