const person = {
  name: "John",
  getName: function() {
    return this.name;
  }
};

person.getName();
