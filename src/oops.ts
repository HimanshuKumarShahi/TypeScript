class Chai{
    flavour:string;
    price:number | string;
    review:string;

    constructor(flavour:string , price:number | string , review:string){
        this.flavour=flavour
        this.price=price
        this.review=review
    }
}

const masalachai = new Chai("lemon" , 15 , "good")
masalachai.flavour="very good"
masalachai.price= 90