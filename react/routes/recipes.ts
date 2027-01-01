import sqlite from 'node:sqlite'

export function recipes(req: any, res: any) {

    const db = new sqlite.DatabaseSync('./routes/ReceitasFinal.db')

    const recipes = db.prepare("SELECT * FROM receitas LIMIT 7").all()

    res.json(recipes)

    db.close
}

// switch tipo {
// 	case "Domingo":
// 		{
// 			rows, err := db.Query("SELECT * FROM receitas WHERE domingo = 'true' ORDER BY random() LIMIT 1;")
// 			if err != nil {
// 				fmt.Printf("Error here")
// 				return receitas, err
// 			}
// 			for rows.Next() {
// 				var rec Receitas
// 				if err := rows.Scan(&rec.ID, &rec.Receita, &rec.Tipo, &rec.Proteina, &rec.Domingo); err != nil {
// 					return receitas, err
// 				}
// 				receitas = append(receitas, rec)
// 			}
// 			if err := rows.Err(); err != nil {
// 				return receitas, err
// 			}
// 			return receitas, nil
// 		}
// 	default:
// 		{
// 			rows, err := db.Query("SELECT * FROM receitas WHERE tipo = '" + tipo + "' AND domingo = 'false' ORDER BY random() LIMIT 8;")
// 			if err != nil {
// 				fmt.Printf("Error here")
// 				return receitas, err
// 			}
// 			for rows.Next() {
// 				var rec Receitas
// 				if err := rows.Scan(&rec.ID, &rec.Receita, &rec.Tipo, &rec.Proteina, &rec.Domingo); err != nil {
// 					return receitas, err
// 				}
// 				receitas = append(receitas, rec)
// 			}
// 			if err := rows.Err(); err != nil {
// 				return receitas, err
// 			}
// 			return receitas, nil
// 		}