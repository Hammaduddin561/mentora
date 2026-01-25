const https = require('https');
const fs = require('fs');
const path = require('path');

// manual parsing of .env.local because dotenv might not be there
const envPath = path.join(__dirname, '.env.local');
let apiKey = '';
try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/HEYGEN_API_KEY=(.*)/);
    if (match) {
        apiKey = match[1].trim();
    }
} catch (e) {
    console.error("Could not read .env.local");
    process.exit(1);
}

if (!apiKey) {
    console.error("No API key found");
    process.exit(1);
}

const options = {
    hostname: 'api.heygen.com',
    path: '/v2/voices',
    method: 'GET',
    headers: {
        'X-Api-Key': apiKey,
        'Accept': 'application/json'
    }
};

const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            if (json.data && json.data.voices) {
                const male = json.data.voices.find(v => v.gender === 'male' && v.language === 'English');
                const female = json.data.voices.find(v => v.gender === 'female' && v.language === 'English');
                console.log("MALE_VOICE_ID=" + (male ? male.voice_id : 'Not Found'));
                console.log("FEMALE_VOICE_ID=" + (female ? female.voice_id : 'Not Found'));
                console.log("MALE_NAME=" + (male ? male.name : ''));
                console.log("FEMALE_NAME=" + (female ? female.name : ''));
            } else {
                console.log("unexpected structure:", JSON.stringify(json).substring(0, 200));
            }
        } catch (e) {
            console.error(e.message);
        }
    });
});

req.on('error', (e) => {
    console.error(e);
});

req.end();
