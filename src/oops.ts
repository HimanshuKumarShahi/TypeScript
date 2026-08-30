class Chai {
  flavour: string;
  price: number | string;
  review: string;

  constructor(flavour: string, price: number | string, review: string) {
    this.flavour = flavour;
    this.price = price;
    this.review = review;
    console.log(this);
  }
}

const masalachai = new Chai("lemon", 15, "good");
masalachai.flavour = "very good";
masalachai.price = 90;

class Books {
  public price: number | string = 70;

  private owner: string = "XYZ";

  view() {
    return (this.owner, this.price);
  }
}

const intrest = new Books();

intrest.view();
console.log(intrest.price);

class Shop {
  protected ShopName = "BookStoles";
}

class Branch extends Shop {
  getName() {
    return this.ShopName;
  }
}

console.log(new Branch().getName());

class Walet {
  #balance = 100000; // Private

  Balanceinfo() {
    return this.#balance;
  }
}

const user = new Walet();

console.log(user.Balanceinfo());

class cup {
  readonly capacity: number = 250;

  constructor(capacity: number) {
    this.capacity = capacity;
  }
}

class Info {
  private _item = 4;

  get item() {
    return this._item;
  }

  set item(value: number) {
    if (value > 10) throw new Error("Too Slow");
    this._item = this.item;
  }
}

const info = new Info();
info.item = 11;

class system {
  static systeminfo = "OK 200";
  constructor(public info: string) {}
}
console.log(system.systeminfo);

abstract class Drink {
  abstract make(): void;
}

class Ok extends Drink {
  make() {
    console.log("Drink Loo");
  }
}
