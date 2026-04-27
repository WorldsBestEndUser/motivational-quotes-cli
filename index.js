/*====================================================================================================================================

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

====================================================================================================================================*/


/*====================================================================================================================================

Code

====================================================================================================================================*/

function getQuote() { // define function


    const axios = require('axios'); // initialize 'axios' constant that facilitates use of dependency

    axios.get('https://zenquotes.io/api/random') // initiate API call
    
    .then(response => { // if call is successful...
        
        // console.log(response); // (test full output)
        // console.log(response.data); // (test response.data output - it is an array containing a single json object)
        

        /****************************************** Step 1A: Structure the returned quote ******************************************/
        
        let isolateJSON = response.data[0]; // pull the json object out of the response.data array and store it in a variable
        // console.log(isolateJSON.q); // (test to make sure we can use dot notation to access values in the key-value pairs)
        let isolateQuote = isolateJSON.q;
        let isolateAuthor = isolateJSON.a;
        // console.log(`"${isolateQuote}" --${isolateAuthor}`); // (structure and test quote as template literal)
        let structuredQuote = `"${isolateQuote}" --${isolateAuthor}`; // store structured quote in variable
        

        /****************************************** Step 1B: Configure console decoration ******************************************/

            // Note: I knew I would need to get the length of the quote and then use it in a for-loop to dynamically generate 
            // my decorative characters, but I had forgotten how to print the output of the loop on a single line. The 
            // inspiration for storing a single instance of a character in a variable, cumulatively concatenating to a string, 
            // and console-logging the result comes from Stack Overflow, but I modified it to use my own character, syntax, and 
            // variable names, as well as a dynamic counter based on the length of the quote.
            // (https://stackoverflow.com/questions/33089739/javascript-for-loop-console-print-in-one-line)

        let quoteLength = structuredQuote.length; // get length of quote and store in variable
        // console.log(quoteLength); // (test output)
        let string = "";
        let char = "=";

        for (let i = 0; i < quoteLength; i++) { // concatenate "=" to cumulative string <<quoteLength>> number of times
            string += char 
        }


        /*********************************************** Step 1C: Print to Console ***********************************************/

        console.log(string); // print first decorative segment
        console.log(structuredQuote); // print Quote
        console.log(`${string}\n`) // print second decorative segment and add a line break to separate from directory prompt
    })

    /* Note: I discovered that modifying the final section of the API url is not enough to throw a custom error; the status will 
    still be 200, and the API will populate a quasi-error message configured by the API developers that utilizes the client-side 
    logic for successful responses. Modifying any other part of the URL appears to force the .catch error. */

    .catch(error => { // if error is thrown...
        
        /*Initial error handling before creating my backupPlan function*/
        // console.log('Could not fetch a quote. Try again later.') // ...print custom error msg to terminal
        
        function backupPlan() { // ...pull random quote from array instead
            

           /*********************************************** Step 2A: Set up array ***********************************************/
           
            const quoteArray = [ // Initialize array
                `"No one can make you feel inferior without your consent." --Eleanor Roosevelt`
                ,`"We have more possibilities available in each moment than we realize." --Thich Nhat Hanh`
                ,`"Alone we can do so little; together we can do so much." --Helen Keller`
                ,`"Until you make the unconscious conscious, it will direct your life and you will call it fate." --Carl Jung`
                ,`"You must never be fearful about what you are doing when it’s right." --Rosa Parks`
                ,`"There are dark shadows on the earth, but its lights are stronger in the contrast." --Charles Dickens`
                ,`"Have no fear of perfection; you'll never reach it." --Marie Curie`
                ,`"My sun sets to rise again." --Robert Browning`
                ,`"At the end of the day, we can endure much more than we think we can." --Frida Kahlo`
                ,`"All know the way; few actually walk it." --Bodhidharma`
                ,`"I’ve learned that making a ‘living’ is not the same as ‘making a life.’ --Maya Angelou"`
                ,`"No valid plans for the future can be made by those who have no capacity for living now." --Alan Watts`
            ]


            /************************************* Step 2B: Configure random quote selection *************************************/

            /* I needed to use w3schools to refresh my memory on the syntax for generating a random (technically pseudo-random 
               I believe?) integer, so I thought it would be a good idea to walk myself through each part of the function to 
               ensure that I understand how it works. My thought process is as follows:
            
               quoteArray contains 12 quotes, so the index range is 0-11. To pull a random quote from the array, we want to 
               generate an integer between 0 and 11 inclusive and use it as the index reference for quoteArray.
               
               Math.random() generates a float >= 0 and < 1. To generate a value between 0 and 11 inclusive, we need to add 1 
               to the highest inclusive index value (11 + 1 = 12) and multiply the sum by the output of Math.random():
               
                    Math.random() * 12
            
               Because Math.random() will always be < 1, the product of Math.random() and 12 will always be < 12. (For example, 
               if the random float is 0.9999999 etc., the product will be 11.9999988.)
               
               The next step is to convert the float to an integer. Our highest index value is 11, so we have to round down to 
               ensure that the integer will always be <= 11. Wrapping the expression in a Math.floor function will achieve this:
               
                    Math.floor(Math.random() * 12)
                
                Finally, to use the randomly generated integer to pull a quote from the array, we use the full expression as the 
                proxy for an index value in the quoteArray reference, and then we can either store the output in a variable for 
                future use or print it to the terminal by putting the function directly into a console.log:

                    randomQuote = quoteArray[Math.floor(Math.random() * 12)]
                    console.log(quoteArray[Math.floor(Math.random() * 12)])

            */
            
            let randomQuote = quoteArray[Math.floor(Math.random() * 12)]; // generate random int and store in variable
            

            /**************************************** Step 2C: Configure console decoration ****************************************/
            
            /* Same logic as above, but I decided to use '/' instead of '=' to make it obvious that this is the error version */

            let quoteLength2 = randomQuote.length; // get length of quote and store in variable
            // console.log(quoteLength2); // (test output)
            let string2 = "";
            let char2 = "/";

            for (let i = 0; i < quoteLength2; i++) {
                string2 += char2 
            }
            

            /********************************************** Step 2D: Print to Console **********************************************/
            
            console.log(string2) // print first decorative segment
            console.log(randomQuote); // print quote
            console.log(`${string2}\n`) // print second decorative segment and add a line break to separate from directory prompt
            }

        backupPlan();
    })

}

getQuote(); // call function

/*====================================================================================================================================

Tests

--Running node index.js displays a new quote in the terminal: Success

--After adding "start": "node index.js" under "scripts" in package.json, running npm start 
  displays a new quote in the terminal: Success

====================================================================================================================================*/