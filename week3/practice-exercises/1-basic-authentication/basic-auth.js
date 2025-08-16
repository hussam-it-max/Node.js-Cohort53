/**
 * 2. Authentication
 *
 * Using fetch, make an authenticated request to https://httpbin.org/basic-auth/admin/hvgX8KlVEa
 * Print the response to the console. Use async-await and try/catch.
 *
 * Hints:
 * - for basic authentication the username and password need to be base64 encoded
 */
    const username='fjjssj';
    const password='12345';
    const URL='httpde;gkblprwegweg';
const testAuthentication = async (req, res) => {
  try{const base64=Buffer.from(`${username}:${password}`).toString("base64");
    const res=await fetch(URL,{
      method:'GET',
      headers:{
        Authorization:`Basic ${base64}`,
      };
      if(res.status===200){
        const data=res.json();
      }
    })


  }

};

testAuthentication().catch(console.error);
