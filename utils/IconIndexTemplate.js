const path = require('path');

function indexTemplate(files) {
  let exportBaseTypes = '';
  const exportEntries = files.map((file, index) => {
    const basename = path.basename(file, path.extname(file));
    const exportName = /^\d/.test(basename) ? `Svg${basename}` : basename;
    exportBaseTypes += `${index === 0 ? ' ' : '|'} '${basename}'`;
    return `export { default as ${exportName} } from './${basename}';`;
  });

  const iconTypes = `export type IconTypes = ${exportBaseTypes}`;
  exportEntries.push(iconTypes);
  return exportEntries.join('\n');
}

module.exports = indexTemplate;
