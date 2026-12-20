/**
 * Runs Python in the browser with Brython, loaded once from a CDN the first time
 * the code page is opened. Output is captured by replacing sys.stdout.
 */
declare global {
  interface Window {
    brython?: (options: Record<string, unknown>) => void;
    __BRYTHON__?: { runPythonSource: (src: string, id: string) => unknown };
    pyOut?: (s: string) => void;
    pyHelpers?: string;
    pyUserCode?: string;
  }
}

const BRYTHON = 'https://cdn.jsdelivr.net/npm/brython@3.12.4/';

/** Test helpers for linked-list and tree problems, available to every run. */
const PRELUDE = `
import collections
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
def make_list(a):
    head = ListNode()
    c = head
    for x in a:
        c.next = ListNode(x)
        c = c.next
    return head.next
def to_list(n):
    r = []
    while n is not None and len(r) < 10000:
        r.append(n.val)
        n = n.next
    return r
def make_tree(a):
    if not a or a[0] is None:
        return None
    root = TreeNode(a[0])
    q = collections.deque([root])
    i = 1
    while q and i < len(a):
        n = q.popleft()
        if i < len(a) and a[i] is not None:
            n.left = TreeNode(a[i])
            q.append(n.left)
        i += 1
        if i < len(a) and a[i] is not None:
            n.right = TreeNode(a[i])
            q.append(n.right)
        i += 1
    return root
def find_node(root, v):
    if root is None:
        return None
    if root.val == v:
        return root
    return find_node(root.left, v) or find_node(root.right, v)
`;

const HARNESS = `
import sys, traceback
from browser import window
class W:
    def write(self, s):
        window.pyOut(s)
    def flush(self):
        pass
sys.stdout = W()
sys.stderr = W()
g = {'__name__': '__main__'}
try:
    exec(window.pyHelpers, g)
    exec(compile(window.pyUserCode, 'your_code.py', 'exec'), g)
except BaseException:
    traceback.print_exc()
`;

const loadScript = (src: string) =>
  new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.appendChild(s);
  });

let loading: Promise<void> | null = null;

export function loadPython(): Promise<void> {
  if (!loading) {
    loading = (async () => {
      await loadScript(`${BRYTHON}brython.min.js`);
      await loadScript(`${BRYTHON}brython_stdlib.js`);
      // Brython only finishes setting itself up once it has processed a Python script tag.
      const init = document.createElement('script');
      init.type = 'text/python';
      init.textContent = 'pass';
      document.body.appendChild(init);
      window.brython?.({ indexedDB: false });
      await new Promise((r) => setTimeout(r, 50));
    })();
    loading.catch(() => {
      loading = null;
    });
  }
  return loading;
}

export interface RunResult {
  output: string;
  failed: boolean;
  ms: number;
}

let runCount = 0;

export async function runPython(code: string): Promise<RunResult> {
  await loadPython();
  let output = '';
  window.pyOut = (s) => {
    output += s;
  };
  window.pyHelpers = PRELUDE;
  window.pyUserCode = code;
  const t0 = performance.now();
  // Script ids must not contain dots, or Brython treats them as a package path.
  window.__BRYTHON__?.runPythonSource(HARNESS, `run${++runCount}`);
  const ms = Math.round(performance.now() - t0);
  output = output.replace(/ {2}File "[^"\n]*", line \d+, in <module>\n {4}exec\(compile\(window\.pyUserCode[^\n]*\n/g, '');
  if (output.length > 20000) output = `${output.slice(0, 20000)}\n… output cut off`;
  return { output, failed: /Traceback \(most recent call last\)/.test(output), ms };
}
