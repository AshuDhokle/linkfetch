import http from 'http';
import https from 'https';

const main = async(url : String) => {
    const links : Array<String> = await fetchHtml(url);
    const results : PromiseSettledResult<{url: String, status: number | String}>[] = await Promise.allSettled(links.map(checkUrl))
    
    console.log(results);
    
}

const fetchLinks = (html : string) : Array<String> =>{
    const regex = /href="(http[s]?:\/\/[^"]+)"/g;
    const links : Array<String> = [];
    let match;

    while ((match = regex.exec(html)) !== null) {
        if (match && match[1]) {
            links.push(match[1]);
        }
    }

    return links;
}

const fetchHtml = (url : String) : Promise<Array<String>> => {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;

    client.get(url.toString(), (res: any) => {
        let data = '';
        let links : Array<String>= []
        res.on('data', (chunk: any)=>{
            data += chunk;
        })

        res.on('end', ()=>{
            links = fetchLinks(data); 
            resolve(links);
        })
    }).on('error', (err: any) => {
        reject(err);
    });
  })
}

const checkUrl = (url : String) : Promise<{ url: String, status: number | String }> =>  {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https : http;
        client.get(url.toString(), (res: any) => {
            if(res.statusCode >= 200 && res.statusCode < 400){
                resolve({ url, status: res.statusCode });
            } else {
                resolve({ url, status: res.statusCode });
            }
        }).on('error', (err: any) => {
            resolve({ url, status: err.message });
        })
    });
}  


main('https://developer.mozilla.org/en-US/').then(()=>{
    console.log('Done');
    process.exit(0);
}).catch((err)=>{
    console.error(err);
    process.exit(1);
});