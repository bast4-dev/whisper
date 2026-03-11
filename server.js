import express from 'express'
import bodyParser from 'body-parser'
import path from 'node:path'
import { getAll, getById, create, updateById, deleteById } from './store.js'

const app = express()

app.use(bodyParser.json())

app.set('view engine', 'ejs')
app.set('views', path.join(process.cwd(), 'views'))

app.use(express.static(path.join(process.cwd(), 'public')))

app.get('/about', async (req, res) => {
  const whispers = await getAll()
  res.render('about', { whispers })
})

// get att
app.get('/api/v1/whisper', async (req, res) => {
  const whispers = await getAll()
  res.json(whispers)
})

// get one by id
app.get('/api/v1/whisper/:id', async (req, res) => {
  const id = parseInt(req.params.id)
  const whisper = await getById(id)
  if (!whisper) {
    res.sendStatus(404)
  } else {
    res.json(whisper)
  }
})

// create
app.post('/api/v1/whisper', async (req, res) => {
  const { message } = req.body
  if (!message) {
    res.sendStatus(400)
  } else {
    const whisper = await create(message)
    res.status(201).json(whisper)
  }
})

// put
app.put('/api/v1/whisper/:id', async (req, res) => {
  const { message } = req.body
  const id = parseInt(req.params.id)
  if (!message) {
    res.sendStatus(400)
  } else {
    const whisper = await getById(id)
    if (!whisper) {
      res.sendStatus(404)
    } else {
      await updateById(id, message)
      res.sendStatus(200)
    }
  }
})

// delete
app.delete('/api/v1/whisper/:id', async (req, res) => {
  const id = parseInt(req.params.id)
  const whisper = await getById(id)
  if (!whisper) {
    res.sendStatus(404)
    return
  }
  await deleteById(id)
  res.sendStatus(200)
})

export { app }