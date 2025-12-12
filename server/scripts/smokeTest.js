const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function run(){
  try{
    const h = await fetch('http://localhost:5000/health');
    console.log('health', h.status, await h.json());
    const l = await fetch('http://localhost:5000/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'admin@example.com',password:'adminpass'})});
    const j = await l.json();
    console.log('login', l.status, j);
    if(j.token){
      const d = await fetch('http://localhost:5000/api/dashboard',{headers:{'Authorization':'Bearer '+j.token}});
      console.log('dashboard', d.status, await d.json());
    }
  }catch(err){
    console.error('smoke test failed', err);
    process.exit(1);
  }
}

run();
