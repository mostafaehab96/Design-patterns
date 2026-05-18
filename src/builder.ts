enum ProductTypes {
  NEW = "new",
  USED = "used",
  ORIGINAL = "original"
}

enum AllowedShipping {
  POSTAL = "postal",
  AIRPLANE = "airplane"
}

class Product {
  constructor (
    public name: string, public description: string, public count: number,
    public type: ProductTypes, public allowedShipping: [AllowedShipping]
  ) {
  }
}

class ProductBuilder {
  private name = "";
  private description = "";
  private count = 0;
  private type = ProductTypes.NEW;
  private allowedShipping: [AllowedShipping] = [AllowedShipping.AIRPLANE];

  setDetails (name: string, description: string) {
    this.name = name;
    this.description = description;
    return this;
  }

  setCount (count: number) {
    this.count = count;
    return this;
  }

  setType (type: ProductTypes) {
    this.type = type;
    return this;
  }

  setAllowedShipping (shipping: [AllowedShipping]) {
    this.allowedShipping = shipping;
    return this;
  }

  build () {
    return new Product(
      this.name, this.description, this.count, this.type, this.allowedShipping);
  }
}

const product: Product = new ProductBuilder()
  .setDetails("Car", "BMW x9").setCount(1)
  .setType(ProductTypes.NEW)
  .setAllowedShipping([AllowedShipping.POSTAL])
  .build();


console.log(product);

