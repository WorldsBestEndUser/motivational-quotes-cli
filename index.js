/************************************************************************************************

Notes

--When I first set up my axios statement and executed "node index" in the terminal, it 
threw an "axios is not defined" error. While researching, I found an entry on Stack 
Overflow that recommended using "import axios from 'axios'", which resolved the initial 
error but led to this one: "Cannot use import statmement outside a module." This took a 
little more research to figure out, but it appears the general consensus is that the 
package.json file needs to contain the key-value pair "type": "module" for the import 
statement to work. The npm default appears to be "type": "commonjs", so I changed "commonjs" 
to "module", and that did the trick. When I ran "node index" again, the data populated in 
the terminal as expected.

--The fun continued when I wrapped the API call in the getQuote function. Another journey 
into Stack Overflow revealed that I would need to change "import axios from 'axios'" to 
"const axios = require('axios')", and then the verbiage of the next error message I received 
suggested that switching "module" back to "commonjs" in package.json would allow me to change 
"type": "module" back to "type": "commonjs". My suspicion was correct, and I was able to pull 
the data again.

--tldr: Two lessons learned...

    --axios behaves differently when using npm instead of axios-http.com / axios.rest

    --expect to troubleshoot when implementing a dependency in a new way (and as always, 
    it's a great feeling when you finally figure it out!) 

************************************************************************************************/


/************************************************************************************************

Code

************************************************************************************************/

function getQuote() {

    const axios = require('axios');

    axios.get('https://zenquotes.io/api/random')
    .then(response => {
        console.log(response.data);
    })
    .catch(error => console.log('Could not fetch a quote. Try again later.'))

}

getQuote();

/************************************************************************************************

Tests

--Running node index.js displays a new quote in the terminal: Success

--After adding "start": "node index.js" under "scripts" in package.json, running npm start 
  displays a new quote in the terminal: Success

************************************************************************************************/