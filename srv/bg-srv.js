const cds = require('@sap/cds');
const { predicate, INSERT } = require('@sap/cds/lib/ql/cds-ql');
//const { default: readXlsxFile } = require('read-excel-file/universal');
const readXlsxFile = require('read-excel-file/node')
 
module.exports = class AttachmentHandler extends cds.ApplicationService {

  init() {
    const { BoardGames , Files } = this.entities;
    
     this.on('CREATE',Files, async  (req, next)=> {
    const chunks = [];

    for await (const chunk of req.data.content) chunks.push(chunk);

    const buffer = Buffer.concat(chunks)
    const rows = await readXlsxFile(buffer);
    const [header, ...body] = rows;
    //console.log(header)
    //console.log(body)
    
    const entries = body.map(([name, price, players,playTimeMinutes, ageRating ]) => ({
    name,
    price: Number(price) * 2,
    players,
    playTimeMinutes: Number(playTimeMinutes),
    ageRating
  
    })  )

   //console.log(entries)
  for (const entry of entries ) await INSERT.into(BoardGames).entries(entry);

    return next();

     }  )
   
    return super.init()

  }

}