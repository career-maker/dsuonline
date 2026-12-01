"""Check every legacy redirect in src/data/redirects.ts against a running site.
Usage: python tools/check_redirects.py [base_url] [resolve_ip]
  e.g. python tools/check_redirects.py https://dsuonline.com 202.66.175.145   (before DNS moves)
Each old path must 301 straight to its target, '/old/' must reach it in 2 hops, and the target must answer 200."""
import re, subprocess, sys

base = (sys.argv[1] if len(sys.argv) > 1 else 'https://dsuonline.com').rstrip('/')
host = re.sub(r'^https?://', '', base).split('/')[0]
extra = ['--resolve', f'{host}:443:{sys.argv[2]}'] if len(sys.argv) > 2 else []
pairs = re.findall(r"\['([^']+)', '([^']+)'\]", open('src/data/redirects.ts', encoding='utf-8').read())


def curl(*args):
    return subprocess.run(['curl', '-s', '-k', *extra, *args], capture_output=True, text=True).stdout


bad = 0
for old, new in pairs:
    head = curl('-I', base + old)
    loc = re.search(r'(?im)^location: (\S+)', head)
    if head.split()[1:2] != ['301'] or not loc or not loc.group(1).endswith(new):
        bad += 1; print('BAD', old, head.split()[1:2], loc and loc.group(1))
    for src, hops in ((old, '1'), (old + '/', '2')):
        code, n, eff = curl('-L', '--max-redirs', '5', '-o', '/dev/null', '-w', '%{http_code} %{num_redirects} %{url_effective}', base + src).split()
        if code != '200' or n != hops or eff != base + new:
            bad += 1; print('BAD chain', src, code, n, eff)
print(f'{len(pairs)} redirects, {bad} problems')
sys.exit(1 if bad else 0)
