const getHome = async (req, res) => {
    try {
        res.render('home.pug');
    } catch (err) {
        console.log(err);
    }
};

module.exports = {
    getHome
}