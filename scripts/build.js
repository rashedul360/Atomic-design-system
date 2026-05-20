const fs = require('fs');
const path = require('path');
const sass = require('sass');

const compile = (src, output) => {
  console.log(path.resolve(src));
  const result = sass.compile(path.resolve(src), {
    style: 'expanded',
    quietDeps: true,
  });

  fs.writeFileSync(path.resolve(output), result.css);
};

compile('src/global.scss', 'lib/global.css');

const getComponents = () => {
  let all_conponents = [];
  const types = ['atoms', 'molicules', 'organisms'];

  types.forEach((type) => {
    const files = fs.readdirSync(`src/${type}`);

    const all_files = files.map((file) => ({
      src: `src/${type}/${file}`,
      output: `lib/${file.slice(0, -4)}.css`,
    }));

    all_conponents = [...all_conponents, ...all_files];
  });

  return all_conponents;
};

getComponents().forEach((component) =>
  compile(component.src, component.output)
);
