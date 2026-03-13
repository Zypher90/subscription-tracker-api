import express from 'express';
import env from './src/config/env.js';
import userRouter from './src/routes/user.routes.js';
import subscriptionRouter from './src/routes/subscription.routes.js';
import authRouter from './src/routes/auth.routes.js';
import connectDB from './src/database/mongodb.js';
import errorMiddleware from './src/middleware/error.middleware.js';
import arcjetMiddleware from "./src/middleware/arcjet.middleware.js";
import workflowRouter from './src/routes/workflow.routes.js';

const app = express();
app.use(express.json());
// app.use(cookieParser());
app.use(arcjetMiddleware)

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/subscriptions', subscriptionRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/workflows', workflowRouter);


app.use(errorMiddleware);

app.get('/', (req, res) => {
    res.send('Subscription tracker API');
})


app.listen(env.PORT, async () => {
    console.log(`Subscription tracker listening on http://localhost:${ env.PORT }`)

    await connectDB();
});