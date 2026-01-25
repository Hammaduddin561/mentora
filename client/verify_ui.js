const http = require('http');

http.get('http://localhost:3000/lesson', (res) => {
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        if (data.includes('Check .env or enter manually')) {
            console.log('SUCCESS: Placeholder found in response.');
        } else {
            console.log('FAILURE: Placeholder NOT found in response.');
        }
    });
}).on('error', (err) => {
    console.log('Error: ' + err.message);
});
