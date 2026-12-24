// Only fixed paths are used in the shot selector.
const attrs=[
 'xmlns="http://www.w3.org/2000/svg"',
 'width="24"',
 'height="24"',
 'viewBox="0 0 24 24"',
 'fill="none"',
 'stroke="currentColor"',
 'stroke-width="1.4"',
 'stroke-linecap="round"',
 'stroke-linejoin="round"',
 'aria-hidden="true"',
 'focusable="false"'
].join(' ');

const shapes={
  wide:'<circle cx="4.4" cy="4.6" r="1.5"/>'
  +'<path d="M1.9 19 8.5 6.1l3.5 6.3 2.8-4.7L22.1 19Z"/>'
  +'<path d="M6 11l2.2 1 1.6-1.6 2 1.6"/>'
  +'<path d="m13.4 10.4 1.7 1 1.2-1.3"/>',
 rail:'<path d="M3.8 16.4V10a1.8 1.8 0 0 1 1.8-1.8h8.8V6.6h5.8v9.8a1.8 1.8 0 0 1-1.8 1.8H5.6a1.8 1.8 0 0 1-1.8-1.8Z"/>'
  +'<path d="M6 8.2V5.9h2.4v2.3"/>'
  +'<path d="M16.2 8.6h2.8v3.2h-2.8Z"/>'
  +'<circle cx="7.2" cy="18" r="1.8"/><circle cx="15.2" cy="18" r="1.8"/>'
  +'<path d="M2.6 19.8h18.8"/>',
 pair:'<circle cx="7.6" cy="6.6" r="2.4"/>'
  +'<path d="M3.7 20.2v-8.4a3.9 3.9 0 0 1 7.8 0v8.4"/>'
  +'<circle cx="16.4" cy="7.7" r="2.2"/>'
  +'<path d="M13.4 20.2v-7.5a3 3 0 0 1 6 0v7.5"/>',
 lamp:'<path d="M9 9l1.2-4.2h3.6L15 9Z"/>'
  +'<circle cx="12" cy="6.9" r="1.1"/>'
  +'<path d="M12 4.8V3.4"/><path d="M12 9v11.4"/><path d="M8.8 20.4h6.4"/>',
 tree:'<path d="M12 6.4 8.6 10.5h1.8l-3.8 3.7h1.9L4.6 18h14.8l-3.9-3.8h1.9L15.4 10.5h-1.8Z"/>'
  +'<path d="M12 18v3"/>'
  +'<path d="M12 2.2c.3 1.1.7 1.5 1.8 1.8-1.1.3-1.5.7-1.8 1.8-.3-1.1-.7-1.5-1.8-1.8 1.1-.3 1.5-.7 1.8-1.8Z"/>'
  +'<circle cx="10.1" cy="12.3" r=".8"/><circle cx="13.4" cy="16.1" r=".8"/>',
 bench:'<path d="M3 14.5h18v2.3H3Z"/>'
  +'<path d="M5.2 14.5V8.2m13.6 0v6.3"/>'
  +'<path d="M5.2 8.2h13.6"/>'
  +'<path d="M5.2 11h13.6"/>'
  +'<path d="M6 16.8v3.4m12-3.4v3.4"/>',
 window:'<path d="M5.4 19.2V11a6.6 6.6 0 0 1 13.2 0v8.2"/>'
  +'<path d="M3.4 19.2h17.2"/>'
  +'<path d="M12 4.4v14.8"/>'
  +'<path d="M5.4 12.4h13.2"/>'
};

export function storyIcon(shot){
 const body=typeof shot==='string'&&Object.prototype.hasOwnProperty.call(shapes,shot)
  ?shapes[shot]
  :shapes.wide;
 return '<svg '+attrs+'>'+body+'</svg>';
}
