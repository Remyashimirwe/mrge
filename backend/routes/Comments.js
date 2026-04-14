const express = require('express');
const Comment = require('../models/Comment');
const routes = express();
routes.post('/', async (req, res) => {
    const comment = await Comment.create(req.body);
    res.json(comment);
});

routes.get('/', async (req, res) => {
    const comments = await Comment.find();
    res.json(comments);
});

routes.put('/:id', async (req, res) => {
    const updated = await Comment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

routes.delete('/:id', async (req, res) => {
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: "Comment deleted" });
});
module.exports = routes;
