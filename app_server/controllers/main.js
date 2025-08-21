/* GET homepage */
const index = (req, res) => {
res.render('index', { title: 'Welcome Page' });
};
module.exports = {
index
};