fetch("http://localhost:3000/_not_existing_" + Date.now()).then(r => r.text()).then(t => {
  if (t.includes('Error')) { console.log(t.substring(t.indexOf('Error') - 20, t.indexOf('Error') + 1000)); }
  else { console.log(t.substring(0, 500)); }
}).catch(console.error);
