var stats =[
    {
        'city': 'San Juan', 
        'zip': '00926', 
        'state': 'PR', 
        'income': '34781',
        'age': '44'
    },
    {
        'city': 'Corona', 
        'zip': '11368', 
        'state': 'NY', 
        'income': '50797',
        'age': '32'
    },
    {
        'city': 'Chicago', 
        'zip': '60629', 
        'state': 'IL', 
        'income': '42019',
        'age': '31'
    },
    {
        'city': 'El Paso', 
        'zip': '79936', 
        'state': 'TX', 
        'income': '54692',
        'age': '31'
    },
    {
        'city': 'Los Angeles', 
        'zip': '90011', 
        'state': 'CA', 
        'income': '36954',
        'age': '28'
    },
    {
        'city': 'Norwalk', 
        'zip': '90650', 
        'state': 'CA', 
        'income': '66453',
        'age': '35'
    }
]

//task1
const { MongoClient } = require('mongodb');

async function main() {
  const client = new MongoClient('mongodb://127.0.0.1:27017');

  try {
    await client.connect();
    console.log('Connected to MongoDB!');

    //1.create database
    const db = client.db('statsdb');
    //console.log('Database created');

    //2.create collection
    // await db.createCollection('cityStats');
    // console.log('Collection created');

    //3.insert data
    // await db.collection('cityStats').insertMany(stats);
    // console.log('Data inserted');

    //4.add records
    // await db.collection('cityStats').insertMany([
    //     {'city': 'Pacoima', 'zip': '91331', 'state': 'CA', 'income': '60360', 'age': '33'},
    //     {'city': 'Ketchikan', 'zip': '99950', 'state': 'AK', 'income': '00000', 'age': '00'}
    // ]);
    // console.log('Records added.');

    //5.find zip for corona
    // const corona = await db.collection('cityStats').findOne({'city': 'Corona'});
    // console.log(corona.zip);

    //6.Find the income for all cities in California
    // const caCities = await db.collection('cityStats').find({'state': 'CA'}).toArray();
    // console.log('The income for cities in CA: ');
    // caCities.forEach(city => console.log(city.income));

    //7.Update the income and age for Alaska
    // await db.collection('cityStats').updateOne({'state': 'AK'}, {$set: {'income': '38910', 'age': '46'}});
    // console.log('Alaska data updated.');

    //8.Sort records in ascending order by state
    const sorted = await db.collection('cityStats').find().sort({'state': 1}).toArray();
    console.log(sorted);
    console.log('Sorted records by state.');

  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error('MongoDB connection failed:', err);
  process.exitCode = 1;
});