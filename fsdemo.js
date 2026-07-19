//import fs from 'fs';
import fs from 'fs/promises';

//fs.readFile('./test.txt', 'utf8', (err, data) => {
//    if(err) throw err;
//});

//const data = fs.readFileSync('./test.txt', 'utf8');
//console.log(data);

const readFile = async () => {
    try {
        const data = await fs.readFile('./test.txt', 'utf8');
        console.log(data);
    } catch (error) {
        console.log(error);
    }
};

const writeFile = async () => {
    try {
        await fs.writeFile('./test.txt', 'New writingsssss');
        console.log('file written to');
    } catch (error) {
        console.log(error);
    }
};

const appendFile = async () => {
    try {
        await fs.appendFile('./test.txt', '\nThis is appended');
        console.log('File appended to..');
    } catch (error) {
        console.log(error);
    }
};

writeFile();
appendFile();
readFile();
