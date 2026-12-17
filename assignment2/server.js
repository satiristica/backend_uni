import express from 'express';

const app = express();
app.use(express.json());

const tasks = [
  { id: 1, title: 'Complete Assignment 2', course: 'Web Technologies', priority: 1, done: false },
  { id: 2, title: 'Solve practice tasks', course: 'Computational Maths', priority: 2, done: true },
  { id: 3, title: 'Prepare oral defense', course: 'Kazakh Language 2', priority: 3, done: true },
  { id: 4, title: 'Write auth app on Go', course: 'Advanced Programming', priority: 2, done: false }
];


app.get('/', (req, res) => {
  res.send('Task Manager API');
});


app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});


app.get('/tasks/stats', (req, res) => {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const open = total - done;

  res.json({ total, done, open });
});


app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Task id must be a positive integer' });
  }

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.json(task);
});


app.get('/tasks', (req, res) => {
  const { done, priority } = req.query;
  let result = tasks;

  if (done !== undefined) {
    if (done !== 'true' && done !== 'false') {
      return res.status(400).json({ error: 'done must be true or false' });
    }
    result = result.filter(t => t.done === (done === 'true'));
  }

  if (priority !== undefined) {
    if (!['1', '2', '3'].includes(priority)) {
      return res.status(400).json({ error: 'priority must be 1, 2, or 3' });
    }
    result = result.filter(t => t.priority === Number(priority));
  }

  res.json(result);
});


app.post('/tasks', (req, res) => {
  const { title, course, priority } = req.body ?? {};

  if (typeof title !== 'string' || title.trim().length < 3 || title.trim().length > 60) {
    return res.status(400).json({ error: 'title must be 3 to 60 characters' });
  }

  if (typeof course !== 'string' || course.trim().length < 2 || course.trim().length > 40) {
    return res.status(400).json({ error: 'course must be 2 to 40 characters' });
  }

  const finalPriority = priority ?? 2;

  if (![1, 2, 3].includes(finalPriority)) {
    return res.status(400).json({ error: 'priority must be 1, 2, or 3' });
  }

  let nextId = 1;

  if (tasks.length > 0) {
    nextId = Math.max(...tasks.map(t => t.id)) + 1;
  }

  const task = {
    id: nextId,
    title: title.trim(),
    course: course.trim(),
    priority: finalPriority,
    done: false
  };

  tasks.push(task);

  res.status(201).set('Location', `/tasks/${task.id}`).json(task);
});


app.patch('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Task id must be a positive integer' });
  }

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { done } = req.body ?? {};

  if (typeof done !== 'boolean') {
    return res.status(400).json({ error: 'done must be true or false' });
  }

  task.done = done;

  res.json(task);
});


app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Task id must be a positive integer' });
  }

  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(index, 1);

  res.sendStatus(204);
});


app.get('/todo', (req, res) => {
  res.redirect('/tasks?done=false');
});


app.get('/echo', (req, res) => {
  res.json({
    method: req.method,
    path: req.path,
    originalUrl: req.originalUrl,
    query: req.query,
    userAgent: req.get('User-Agent'),
    ip: req.ip
  });
});


app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
