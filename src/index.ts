import { Elysia } from 'elysia'
import { swagger } from '@elysiajs/swagger' // 1. ต้อง Import ตัวนี้

const app = new Elysia()
    .use(swagger()) // 2. ต้องมีบรรทัดนี้ก่อน Routes อื่นๆ
    .get('/', () => 'Hello Elysia')
    .get('/test', () => 'test api')
    .listen(process.env.PORT || 3000)

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)