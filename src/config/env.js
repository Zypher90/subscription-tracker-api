import { config } from 'dotenv';

config( {path : `.env.${process.env.NODE_ENV || 'development'}.local`} );

const env = process.env;

console.log(env.NODE_ENV);

export default env;
