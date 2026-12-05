import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],server:{proxy:{'/api':{target:'http://localhost:3001',configure:p=>p.on('proxyReq',(pr,req)=>pr.setHeader('x-forwarded-host',req.headers.host))}}}});
