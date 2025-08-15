
const { writeFileSync, mkdirSync } = require('fs');

require('dotenv').config();

const targetPath = './src/environments/environment.ts';
const targetPathDev = './src/environments/environment.development.ts';

if(  !process.env['GOOGLE_MAPS_API_KEY'] ) {
    throw new Error('GOOGLE_MAPS_API_KEY is not set in the environment variables.');
}

const envFileContent = `
    export const environment = {
        production: false,
        googleMapsApiKey: '${process.env['GOOGLE_MAPS_API_KEY']}'
    };
`;

mkdirSync('./src/environments', { recursive: true });

writeFileSync(targetPath, envFileContent);
writeFileSync(targetPathDev, envFileContent);

