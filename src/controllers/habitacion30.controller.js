const habitaciones = [
    {id: 1, tipodehabitacion: 'penthouse'},
    {id: 2, tipodehabitacion: 'suite'},
    {id: 3, tipodehabitacion: 'doble'}
];

const index = (req, res) => {
    res.render('habitaciones/index', { habitaciones });
};

const show = (req, res) => {
    const { id } = req.params;
    const habitacion = habitaciones.find(h => h.id === parseInt(id));

    if (!habitacion) {
        res.status(404).send('Habitación no encontrada');
    } else {
        res.render('habitaciones/show', { habitacion });
    }
};

const create = (req, res) => {
    res.render('habitaciones/create');
};

const store = (req, res) => {
    const { tipodehabitacion } = req.body;
    const nuevaHabitacion = {
        id: habitaciones.length + 1,
        tipodehabitacion
    };

    habitaciones.push(nuevaHabitacion);
    res.redirect('/habitaciones');
};

module.exports = {
    index,
    show,
    create,
    store
};