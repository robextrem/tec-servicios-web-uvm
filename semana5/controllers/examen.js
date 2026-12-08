const examenCalif = (req, res) => {
	res.status(200).json({
		calificacion: 10
	})
}

const calificacion = (req, res) => {
	const promedio = req.body.promedio
	res.status(200).json({
		resultado: "Aprobado con " + promedio 
	})
}

const saludar = (req, res) => {

	const nombre = req.params.nombre
    const edad = req.body.edad
	const lugar = req.body.ciudad

	if(!lugar){
		res.status(400).json({
			"error": "Falta el lugar"
		})
	} 

	res.status(200).json({
		"saludo": "Hola "+ nombre + " de "+ edad + " anios" + ", bienvenido a " + lugar
	})
}

const perrito = (req, res) =>{

	const raza = req.query.raza
	const edad = req.query.edad

	res.status(200).json({
		caballito: "caballito",
		raza, // raza: raza
		edad // "edad": edad
	})
}

export {examenCalif, calificacion, saludar, perrito}