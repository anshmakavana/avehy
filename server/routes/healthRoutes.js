import { Router } from 'express'
import pool from '../db/connection.js'

const router = Router()

router.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1')

        res.json({
            status: 'ok',
            database: 'connected',
        })
    } catch (error) {
        console.error('Database connection failed:', error)

        res.status(500).json({
            status: 'error',
            database: 'disconnected',
        })
    }
})

export default router