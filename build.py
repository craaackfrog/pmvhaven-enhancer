#!/usr/bin/env python3
"""Join src/*.js, in file name order, into pmvhaven-enhancer.user.js, the file Tampermonkey installs and updates from."""
import hashlib, pathlib, re, sys

# The user's "Also in" CSS must stay byte-identical.
ALSO_IN_SHA256 = '7aa5d693e85718fa0926dfa1fe10c5d4f031ed01b9227f66fde06d78e9f126f3'

root = pathlib.Path(__file__).parent
code = b''.join(p.read_bytes() for p in sorted((root / 'src').glob('*.js'))).decode('utf-8')

header = re.search(r'^// @version\s+(\S+)', code, re.M).group(1)
const = re.search(r"const VERSION = '([^']+)';", code).group(1)
if header != const:
    sys.exit(f'Version mismatch: @version {header}, VERSION {const}')

also_in = re.search(r'^    \.pmv-pal-also-head \{.*?^    \.pmv-pal-also-arrow:not\(:disabled\):hover [^\n]*\n', code, re.M | re.S)
if not also_in or hashlib.sha256(also_in.group(0).encode('utf-8')).hexdigest() != ALSO_IN_SHA256:
    sys.exit('The "Also in" CSS block changed. Restore it.')

out = root / 'pmvhaven-enhancer.user.js'
out.write_bytes(code.encode('utf-8'))
print(out.name, header)
