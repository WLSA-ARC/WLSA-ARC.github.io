import path from 'node:path';
import {fileURLToPath} from 'node:url';

const repository = fileURLToPath(new URL('../../', import.meta.url));

export const materialRoots = [
  {year: '26', directory: path.join(repository, '26'), prefix: 'uploads'},
  {year: '27', directory: path.join(repository, '27'), prefix: 'uploads/27'},
];

export function publicPath(root, file) {
  return root.prefix + '/' + path.relative(root.directory, file).split(path.sep).join('/');
}
