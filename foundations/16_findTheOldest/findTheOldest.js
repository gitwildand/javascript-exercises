const findTheOldest = function(people) {
    let old;
    let oage = 0;

    
for (const person of people) {
  if(Object.hasOwn(person, "yearOfDeath")) {
    person.age = person.yearOfDeath - person.yearOfBirth;
  } else {
    const currentYear = new Date().getFullYear();
    person.age = currentYear - person.yearOfBirth;
  }
}

for (const person of people) {
    if(person.age > oage) {
        old = person.name;
        oage = person.age;
    }
}

    
return people.find(person => person.name === old);
};


// Do not edit below this line
module.exports = findTheOldest;
