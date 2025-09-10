//eg:1
  // const heading = React.createElement('h1',{id: 'heading', xyz: 'abc'}, 'hello world from react');

  // console.log(heading); //object - react element

  // const root = ReactDOM.createRoot(document.getElementById('root'));
  // root.render(heading);


//eg:2
/*
<div id = 'parent'>
  <div id = 'child'>
    <h1>i am a h1 tag</h1>
  </div>
</div>
*/
// const parent = React.createElement('div', {id: 'parent'}, React.createElement('div', {id:'child'}, React.createElement('h1',{}, 'i am a h1 tag')) );
// console.log(parent);
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(parent);


//eg:3
/*
<div id = 'parent'>
  <div id = 'child'>
    <h1>i am a h1 tag</h1>
    <h2>i am a h2 tag</h2>
  </div>
</div>
*/
// const parent = React.createElement('div', {id: 'parent'}, React.createElement('div', {id:'child'}, [
//   React.createElement('h1',{}, 'i am a h1 tag'), 
//   React.createElement('h2', {}, 'i am a h2 tag')]) );
// console.log(parent);
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(parent);


//eg:4
/*
<div id = 'parent'>
  <div id = 'child'>
    <h1>i am a h1 tag</h1>
    <h2>i am a h2 tag</h2>
  </div>
  <div id = 'child2'>
    <h1>i am a h1 tag</h1>
    <h2>i am a h2 tag</h2>
  </div>
</div>
*/
const parent = React.createElement('div',{id: 'parent'}, [
  React.createElement('div',{id: 'child'}, 
        [React.createElement('h1',{}, 'i am a h1 tag'), 
        React.createElement('h2',{}, 'i am a h2 tag')]),
  React.createElement('div',{id: 'child2'},
        [React.createElement('h1',{},'i am a h1 tag'), 
        React.createElement('h2',{}, 'i am a h2 tag')])
]); 
console.log(parent);
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);