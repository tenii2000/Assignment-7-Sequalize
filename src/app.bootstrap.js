
import { NODE_ENV, port } from '../config/config.service.js'
import { checkDBConnection, syncDBConnection } from './DB/connection.db.js'
import { commentRouter } from './modules/comment/index.js'
import { postRouter, userRouter } from './modules/index.js'

import express from 'express'

async function bootstrap() {
    const app = express()
    await checkDBConnection();
    await syncDBConnection()

    app.use(express.json())

    app.get('/', (req, res) => res.send('Hello in Blog App!'))

    app.use('/users', userRouter)
    app.use('/posts', postRouter)
    app.use('/comments', commentRouter)



    app.use('{/*dummy}', (req, res) => {
        return res.status(404).json({ message: "Invalid application routing" })
    })

    app.use((error, req, res, next) => {
        const status = error.cause?.status ?? 500;

        const response = {
            error_message: error.message || 'Something went wrong',
        };

        
        if (process.env.NODE_ENV === 'development' && error.stack) {
            response.stack = error.stack.split('\n').map(line => line.trim());
        }

        res.status(status).json(response);
    });

    app.listen(port, () => console.log(`Example app listening on port ${port}!`))
}
export default bootstrap