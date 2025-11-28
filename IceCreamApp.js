
const express = require( "express" );
const app = express();
const port = 3000;

app.use( express.static( 'MyIceCreamCss' ) );
app.use( express.json() );
app.use( express.urlencoded( { extended: true } ) );

// Array Made 4 Ice Cream
let IceCreams = [
    { id: 1, Flavour: 'Strawberry', Toppings: 'Toffee Snippets', Type: 'Ice Cream Cake', Size: 'Big' },
    { id: 2, Flavour: 'Vanilla', Toppings: 'Rainbow Skittles', Type: 'Ice Cream Tub', Size: 'Medium' },
    { id: 3, Flavour: 'Chocolate', Toppings: 'Blue Sprinkles', Type: 'Ice Cream Cone', Size: 'Small' }
];

// Imports and Styling from Bootstrap and custom CSS
const bootstrapCSSstyling = ( title, content ) => `
   <!DOCTYPE html>
    <html>
    <head>
        <title>${ title }</title>
        <link href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel = "stylesheet">
        <link href = "https://fonts.googleapis.com/css2?family=Comic+Neue&display=swap" rel = "stylesheet">
        <link href = "/IceCream.css" rel = "stylesheet">
    </head>
    <body>
        <nav class = "navbar navbar-expand-lg">
            <div class = "container-fluid">
                <a class = "navbar-brand" href = "/"> 🍦 Ice Cream Designer 🍦 </a>
                <button class = "navbar-toggler" type = "button" data-bs-toggle = "collapse" data-bs-target = "#navbarNavDropdown">
                    <span class = "navbar-toggler-icon"></span>
                </button>
                <div class = "collapse navbar-collapse" id = "navbarNavDropdown">
                    <ul class = "navbar-nav ms-auto">
                        <li class = "nav-item">
                            <a class = "nav-link" href = "/">Home</a>
                        </li>
                        <li class = "nav-item">
                            <a class = "nav-link" href = "/addIceCream">Add</a>
                        </li>
                        <li class = "nav-item dropdown">
                            <a class = "nav-link dropdown-toggle" role="button" data-bs-toggle = "dropdown">
                                More
                            </a>
                            <ul class = "dropdown-menu">
                                <li><a class = "dropdown-item" href = "/deleteAllIceCream" 
                                style = "color: rgb(255, 133, 192)"> Clear All </a></li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>

        <div class = "container py-4">
            ${ content }
        </div>
        <script src = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

    <br>
    <h1><center> Reccomended Ice Cream Flavours </center></h1>
        <div class = "row row-cols-1 row-cols-md-3 g-4">
    <div class = "col">
        <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/CopyofCopyofEARLGREYTEA_600x.png?v=1703220217"
         class = "card-img-top" alt = "Honey Blueberry Ice Cream w/ Blue Cover">
        <div class = "card-body">
            <a href = "/HoneyBlueberry" class = "btn btn-pink">Honey Blueberry</a><br><br>
            <p class = "card-text"> A delicious blend of flavour between both honey and blueberries! 
            Gives a sweet bite, with a tangy aftertaste! </p>
        </div>
        </div>
    </div>

    <div class="col">
        <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/CopyofCopyofMARIONBERRYCHEESECAKE_600x.png?v=1703220432"
         class = "card-img-top" alt = "Honey Strawberry Ice Cream w/ Pink Cover">
        <div class = "card-body">
            <a href = "/HoneyStrawberry" class = "btn btn-pink">Honey Strawberry</a><br><br>
            <p class = "card-text"> A whirlwind of flavour with both honey and strawberry in one bite! 
            Bonus pieces of strawberries within the blend itself!</p>
        </div>
        </div>
    </div>

    <div class = "col">
        <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/CopyofCopyofSICILIANPISTACHIO_600x.png?v=1703215227"
         class = "card-img-top" alt  = "Honey Macha Ice Cream w/ Green Cover">
        <div class = "card-body">
            <a href = "/HoneyMacha" class = "btn btn-pink">Honey Macha</a><br><br>
            <p class = "card-text"> Honey and macha, in one?! 
            A delicious combo between the two to create an explosion of exquisite flavours! </p>
        </div>
        </div>
    </div>
    </div>

    <br><br>
    <h1><center> Reccomended Ice Cream Flavours ( For Vegans! ) </center></h1>

        <div class = "row row-cols-1 row-cols-md-3 g-4">
    <div class = "col">
        <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/NEWVeganCookiesandCreamCaramelSwirlVeganCookies_CreamCaramelSwirl_600x.png?v=1704190135"
         class = "card-img-top" alt = "Vegan Cashew & Oat Ice Cream w/ Blue Cover">
        <div class = "card-body">
            <a href = "/CashewOat" class = "btn btn-pink">Vegan Cashew & Oat</a><br><br>
            <p class = "card-text"> A delicious combination of cashews and oats, just absolute yummers.
            A great dessert for both vegans and others alike. </p>
        </div>
        </div>
    </div>

    <div class = "col">
        <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/VeganChocolateCookieDoughHoneycomb_600x.png?v=1704191093"
         class = "card-img-top" alt = "Vegan Oat w/ Pink Cover">
        <div class = "card-body">
            <a href = "/Oat" class = "btn btn-pink">Vegan Oat</a><br><br>
            <p class = "card-text"> A yummy treat of oat ice cream, both healthy and tasty! 
            A delicious dessert for both vegans and others alike. </p>
        </div>
        </div>
    </div>

    <div class = "col">
        <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/VeganPeanutButterBrownieHoneycombcopy_600x.png?v=1704190487"
         class = "card-img-top" alt = "Vegan Cashew w/ Yellow Cover">
        <div class = "card-body">
            <a href = "/Cashew" class = "btn btn-pink">Vegan Cashew</a><br><br>
            <p class = "card-text"> Absolute yummers with this nutricious yet delicious cashew ice cream! 
            A great dessert for both vegans and others alike. </p>
        </div>
        </div>
    </div>
    </div>
    <br><br>

    </body>
    </html>`;

// The actual HomePage
app.get( "/", ( req, res ) =>
{
    res.send(
        bootstrapCSSstyling(
            "Welcome to Ice Cream Designer",
            `<h1> Welcome to the Ice Cream Designer! </h1>
      <p style = "color: rgb( 210, 49, 129 )"> The Perfect Site to "Dress Up" Your Ice-Creams!! Yippee! <br>
      This Site Was Made By~ Jisha Sian!! </p>
      <a href = "/IceCreams" class = "btn btn-pink"> View Your Ice Cream List </a>
      `
        )
    );
} );

// Display of Ice Creams from Array
app.get( "/IceCreams", ( req, res ) =>
{
    const list = IceCreams.map( ice => `
        <li class = "list-group-item card p-3 mb-2">
            <b><h3> ${ ice.Flavour } </h3></b> 
            <br> <b>Toppings:</b> ${ ice.Toppings }
            <br> <b>Type:</b> ${ ice.Type }
            <br> <b>Size:</b> ${ ice.Size }
            <br>
            <a href = "/editIceCream/${ ice.id }" class = "btn btn-sm btn-warning mt-2"> Edit </a>
            <form action = "/deleteIceCream/${ ice.id }" method = "POST" style = "display:inline">
                <button type = "submit" class = "btn btn-sm btn-danger mt-2"> Delete </button>
            </form>
        </li>
    ` ).join('');

    res.send( bootstrapCSSstyling( "Ice Cream List", `
        <h1 class = "mb-4"> Ice Cream List </h1>
        <p style = "color: rgb( 210, 49, 129 )"> An Ice-Cream Customization Website, Created By Jisha Sian! <br>
        A Dress-Up Site For Your Ice-Creams~! </p>
        <a href = "/addIceCream" class = "btn btn-pink mb-3"> Add New Ice Cream </a>
        <ul class = "list-group"> ${ list } </ul>
    `) );
} );

// Custom placeholder prompts for Ice Creams
app.get( "/addIceCream", ( req, res ) => 
{
    res.send( bootstrapCSSstyling( "Add Ice Cream", `
        <h1 class = "mb-4">Add an Ice Cream </h1>
        <form action = "/addIceCream" method = "POST">
            <div class = "mb-3">
                <label>Ice Cream Flavour</label>
                <input name = "Flavour" class = "form-control" placeholder = "Feeling Strawberry? Orr Chocolate?" required />
            </div>
            <div class = "mb-3">
                <label>Toppings</label>
                <input name = "Toppings" class = "form-control" placeholder = "Chocolate Chips are a Classic." required />
            </div>
            <div class = "mb-3">
                <label>Type</label>
                <input name = "Type" class = "form-control" placeholder = "Perhaps a Cone?" required />
            </div>
            <div class = "mb-3">
                <label>Size</label>
                <input name = "Size" class = "form-control" placeholder = "Feeling a Small or Large?" required />
            </div>
            <button type = "submit" class = "btn btn-pink">Add Ice Cream</button>
        </form>
        <br>
        <a href = "/IceCreams" class = "btn btn-grey">Back to List</a>
    `) );
} );

// Adding more Ice creams before redirect to homepage
app.post( '/addIceCream', ( req, res ) => 
{
    const newId = IceCreams.length + 1;
    IceCreams.push(
        {
            id: newId,
            Flavour: req.body.Flavour,
            Toppings: req.body.Toppings,
            Type: req.body.Type,
            Size: req.body.Size
        } );
    res.redirect( '/IceCreams' );
} );


// Deleting Ice Cream :(
app.post( '/deleteIceCream/:id', ( req, res ) => 
{
    const id = parseInt( req.params.id );
    IceCreams = IceCreams.filter( b => b.id !== id );
    res.redirect( '/IceCreams' );
} );

// All Ice Cream go Bye Bye
app.get( '/deleteAllIceCream', ( req, res ) => 
{
    IceCreams = [];
    res.redirect( '/IceCreams' );
} );

// Editing a choice
app.get('/editIceCream/:id', ( req, res ) => 
{
    const id = parseInt( req.params.id );
    const Flave = IceCreams.find( ice => ice.id === id );

    if ( !Flave ) 
    {
        return res.send( bootstrapCSSstyling( "Not Found", `
            <p>Ice Cream Flavour not found.</p>
            <br>
            <a href = "/IceCreams" class = "btn btn-grey">Back to List</a>
        `) );
    }

    res.send( bootstrapCSSstyling( "Edit Ice Cream", `
        <h1 class = "mb-4">Edit Ice Cream</h1>
        <form action = "/editIceCream/${ Flave.id }" method = "POST">
            <div class = "mb-3">
                <label>Ice Cream Flavour</label>
                <input name = "Flavour" class = "form-control" value = "${ Flave.Flavour }" required />
            </div>
            <div class="mb-3">
                <label>Toppings</label>
                <input name = "Toppings" class = "form-control" value = "${ Flave.Toppings }" required />
            </div>
            <div class = "mb-3">
                <label>Type</label>
                <input name = "Type" class = "form-control" value = "${ Flave.Type }" required />
            </div>
            <div class = "mb-3">
                <label>Size</label>
                <input name = "Size" class = "form-control" value = "${ Flave.Size }" required />
            </div>
            <button type = "submit" class = "btn btn-pink">Update Ice Cream</button>
        </form>
        <br>
        <a href = "/IceCreams" class = "btn btn-grey">Back to List</a>
    `) );
} );

// Editing Ice Cream List
app.post( '/editIceCream/:id', ( req, res ) => 
{
    const id = parseInt( req.params.id );
    for ( let i = 0; i < IceCreams.length; i++ ) 
    {
        if (IceCreams[ i ].id === id) 
        {
            IceCreams[ i ].Flavour = req.body.Flavour;
            IceCreams[ i ].Toppings = req.body.Toppings;
            IceCreams[ i ].Type = req.body.Type;
            IceCreams[ i ].Size = req.body.Size;
            break;
        }
    }
    res.redirect( '/IceCreams' );
} );

// Honey Blueberry Ice Cream Route
app.get( '/HoneyBlueberry', ( req, res ) => 
{
    res.send(`
    <head>
        <link href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel = "stylesheet">
        <link href = "https://fonts.googleapis.com/css2?family=Comic+Neue&display=swap" rel = "stylesheet">
        <link href = "/IceCream.css" rel = "stylesheet">
    </head>
    
    <br><br><br><br>
    <div class="container py-5">
  <div class="row g-4 align-items-start">
    
    <div class = "col-md-6">
      <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/CopyofCopyofEARLGREYTEA_600x.png?v=1703220217"
         class = "card-img-top product-img" alt = "Honey Blueberry Ice Cream">
        <div class = "card-body">
          <h4 class = "card-title" style = "color: rgb( 210, 49, 129 )">Honey Blueberry</h4>
          <p class = "card-text">A sweet yet tangy dessert option!</p>
          <a href = "/" class = "btn btn-pink w-100">Return To Homepage</a>
        </div>
      </div>
    </div>

    
    <div class = "col-md-6">
      <div class = "description-box">
        <h4 class = "mb-3" style = "color: rgb( 210, 49, 129 )">About This Scoop!</h4>
        <div class = "form-control" style = "height: 350px">

      Blueberry Honey Ice Cream is a rich and refreshing frozen dessert that combines the natural sweetness of honey with the tart,
       fruity burst of ripe blueberries. The ice cream base is typically smooth and creamy, often made with a custard of egg yolks,
        cream, and milk, gently sweetened with honey instead of refined sugar. Swirls or chunks of real blueberry compote or
         puree add vibrant color and a tangy contrast, creating a marbled effect throughout. 
         <br><br>

      The flavor is well-balanced: the floral notes of honey complement the bright, slightly acidic 
      taste of blueberries, making it both indulgent and refreshing. The texture is velvety and luscious, 
      with occasional bursts of juicy fruit. Blueberry honey ice cream is perfect on its own, but also pairs 
      beautifully with shortbread, lemon cake, or a drizzle of extra honey.
      <br><br>

    </div>
  </div>
</div>
</div>
    `);
} );

// Honey Strawberry Ice Cream Route
app.get( '/HoneyStrawberry', ( req, res ) => 
{
    res.send(`
    <head>
        <link href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel = "stylesheet">
        <link href = "https://fonts.googleapis.com/css2?family=Comic+Neue&display=swap" rel = "stylesheet">
        <link href = "/IceCream.css" rel = "stylesheet">
    </head>
    
    <br><br><br><br>
    <div class="container py-5">
  <div class="row g-4 align-items-start">
    
    <div class = "col-md-6">
      <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/CopyofCopyofMARIONBERRYCHEESECAKE_600x.png?v=1703220432"
         class = "card-img-top product-img" alt = "Honey Strawberry Ice Cream">
        <div class = "card-body">
          <h4 class = "card-title" style = "color: rgb( 210, 49, 129 )">Honey Strawberry</h4>
          <p class = "card-text">A sweet yet tangy dessert option!</p>
          <a href = "/" class = "btn btn-pink w-100">Return To Homepage</a>
        </div>
      </div>
    </div>

    
    <div class = "col-md-6">
      <div class = "description-box">
        <h4 class = "mb-3" style = "color: rgb( 210, 49, 129 )">About This Scoop!</h4>
        <div class = "form-control" style = "height: 350px">

      Strawberry Honey Ice Cream is a rich and refreshing frozen dessert that combines the natural sweetness of honey with the tart,
       fruity burst of ripe strawberries. The ice cream base is typically smooth and creamy, often made with a custard of egg yolks,
        cream, and milk, gently sweetened with honey instead of refined sugar. Swirls or chunks of real blueberry compote or
         puree add vibrant color and a tangy contrast, creating a marbled effect throughout. 
         <br><br>

      The flavor is well-balanced: the floral notes of honey complement the bright, slightly acidic yet sweet 
      taste of strawberries, making it both indulgent and refreshing. The texture is velvety and luscious, 
      with occasional bursts of juicy fruit. Strawberry honey ice cream is perfect on its own, but also pairs 
      beautifully with shortbread, lemon cake, or a drizzle of extra honey.
      <br><br>

    </div>
  </div>
</div>
</div>
    `);
} );

// Honey Macha Ice Cream Route
app.get( '/HoneyMacha', ( req, res ) => 
{
    res.send(`
    <head>
        <link href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel = "stylesheet">
        <link href = "https://fonts.googleapis.com/css2?family=Comic+Neue&display=swap" rel = "stylesheet">
        <link href = "/IceCream.css" rel = "stylesheet">
    </head>
    
    <br><br><br><br>
    <div class="container py-5">
  <div class="row g-4 align-items-start">
    
    <div class = "col-md-6">
      <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/CopyofCopyofSICILIANPISTACHIO_600x.png?v=1703215227"
         class = "card-img-top product-img" alt = "Honey Macha Ice Cream">
        <div class = "card-body">
          <h4 class = "card-title" style = "color: rgb( 210, 49, 129 )">Honey Macha</h4>
          <p class = "card-text">A dessert option, that is as sweet as it is delicious!</p>
          <a href = "/" class = "btn btn-pink w-100">Return To Homepage</a>
        </div>
      </div>
    </div>

    
    <div class = "col-md-6">
      <div class = "description-box">
        <h4 class = "mb-3" style = "color: rgb( 210, 49, 129 )">About This Scoop!</h4>
        <div class = "form-control" style = "height: 350px">

      Honey Matcha Ice Cream is a creamy, elegant dessert that blends the earthy bitterness of premium matcha 
      green tea with the delicate floral sweetness of honey. The base is typically made from a rich custard or 
      milk-cream mixture, with finely ground matcha powder whisked in to create a vibrant green hue and a complex, 
      slightly grassy flavor. 
      <br><br>

      The addition of honey adds a smooth, natural sweetness that softens matcha's sharp edge without overpowering it. 
      The result is a harmonious flavor profile—deep, umami-rich matcha balanced by the mellow, golden tones of honey.
      <br><br>

      Silky in texture and subtly sweet, honey matcha ice cream offers a refined taste experience. 
      It's ideal for those who appreciate desserts that are less sugary and more nuanced. Serve it solo, with toasted 
      sesame seeds, or alongside mochi or red bean paste for a traditional Japanese-inspired treat.
      <br><br>

    </div>
  </div>
</div>
</div>
    `);
} );

// Cashew & Oat Ice Cream Route
app.get( '/CashewOat', ( req, res ) => 
{
    res.send(`
    <head>
        <link href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel = "stylesheet">
        <link href = "https://fonts.googleapis.com/css2?family=Comic+Neue&display=swap" rel = "stylesheet">
        <link href = "/IceCream.css" rel = "stylesheet">
    </head>
    
    <br><br><br><br>
    <div class="container py-5">
  <div class="row g-4 align-items-start">
    
    <div class = "col-md-6">
      <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/NEWVeganCookiesandCreamCaramelSwirlVeganCookies_CreamCaramelSwirl_600x.png?v=1704190135"
         class = "card-img-top product-img" alt = "Cashew & Oat Ice Cream">
        <div class = "card-body">
          <h4 class = "card-title" style = "color: rgb( 210, 49, 129 )">Vegan Cashew & Oat</h4>
          <p class = "card-text">A dessert option, that can be enjoyed by both vegans and others alike!</p>
          <a href = "/" class = "btn btn-pink w-100">Return To Homepage</a>
        </div>
      </div>
    </div>

    
    <div class = "col-md-6">
      <div class = "description-box">
        <h4 class = "mb-3" style = "color: rgb( 210, 49, 129 )">About This Scoop!</h4>
        <div class = "form-control" style = "height: 350px">

      Cashew Oat Ice Cream is a smooth, dairy-free dessert that combines the rich, buttery flavor of cashews with 
      the wholesome creaminess of oats. Crafted from a blend of soaked cashews and oat milk (or oats blended into a creamy base), 
      this plant-based ice cream offers a naturally thick and velvety texture that rivals traditional dairy versions.
      <br><br>

      Cashews bring a subtle nuttiness and richness, while oats contribute a mild, comforting sweetness and a slightly earthy undertone. 
      The result is a well-rounded, neutral base that can be enjoyed on its own or infused with additional flavors like vanilla, cinnamon, 
      maple, or fruit.
      <br><br>

      Perfect for those seeking a vegan or lactose-free treat, cashew oat ice cream is both indulgent and nourishing. It's ideal for pairing 
      with fruit compotes, chocolate sauce, or crumbled granola for added texture and flavor.
      <br><br>

    </div>
  </div>
</div>
</div>
    `);
} );

//  Oat Ice Cream Route
app.get( '/Oat', ( req, res ) => 
{
    res.send(`
    <head>
        <link href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel = "stylesheet">
        <link href = "https://fonts.googleapis.com/css2?family=Comic+Neue&display=swap" rel = "stylesheet">
        <link href = "/IceCream.css" rel = "stylesheet">
    </head>
    
    <br><br><br><br>
    <div class="container py-5">
  <div class="row g-4 align-items-start">
    
    <div class = "col-md-6">
      <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/VeganChocolateCookieDoughHoneycomb_600x.png?v=1704191093"
         class = "card-img-top product-img" alt = "Oat Ice Cream">
        <div class = "card-body">
          <h4 class = "card-title" style = "color: rgb( 210, 49, 129 )">Vegan Oat</h4>
          <p class = "card-text">A dessert option, that can be enjoyed by both vegans and others alike!</p>
          <a href = "/" class = "btn btn-pink w-100">Return To Homepage</a>
        </div>
      </div>
    </div>

    
    <div class = "col-md-6">
      <div class = "description-box">
        <h4 class = "mb-3" style = "color: rgb( 210, 49, 129 )">About This Scoop!</h4>
        <div class = "form-control" style = "height: 350px">

      Oat Ice Cream is a creamy, plant-based frozen dessert made primarily from oats or oat milk, 
      offering a dairy-free alternative that's both smooth and satisfying. Known for its naturally mild, slightly sweet, 
      and earthy flavor, oat ice cream has a comforting taste that appeals to a wide range of palates.
      <br><br>

      The texture is rich and luscious, often comparable to traditional ice cream, thanks to the natural starches in oats that 
      create a thick, custard-like consistency. It's a versatile base that pairs well with a variety of flavors—ranging from classic 
      vanilla and chocolate to bold additions like coffee, caramel, berries, or spices like cinnamon and chai.
      <br><br>

      Oat Ice Cream is perfect for vegans, those with dairy sensitivities, or anyone seeking a more sustainable dessert option. 
      It's enjoyable on its own, in a cone, or as a creamy complement to pies, cakes, or fresh fruit.
      <br><br>

    </div>
  </div>
</div>
</div>
    `);
} );

// Cashew  Ice Cream Route
app.get( '/Cashew', ( req, res ) => 
{
    res.send(`
    <head>
        <link href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel = "stylesheet">
        <link href = "https://fonts.googleapis.com/css2?family=Comic+Neue&display=swap" rel = "stylesheet">
        <link href = "/IceCream.css" rel = "stylesheet">
    </head>
    
    <br><br><br><br>
    <div class="container py-5">
  <div class="row g-4 align-items-start">
    
    <div class = "col-md-6">
      <div class = "card">
        <img src = "https://vanleeuwenicecream.sg/cdn/shop/files/VeganPeanutButterBrownieHoneycombcopy_600x.png?v=1704190487"
         class = "card-img-top product-img" alt = "Cashew Ice Cream">
        <div class = "card-body">
          <h4 class = "card-title" style = "color: rgb( 210, 49, 129 )">Vegan Cashew</h4>
          <p class = "card-text">A dessert option, that can be enjoyed by both vegans and others alike!</p>
          <a href = "/" class = "btn btn-pink w-100">Return To Homepage</a>
        </div>
      </div>
    </div>

    
    <div class = "col-md-6">
      <div class = "description-box">
        <h4 class = "mb-3" style = "color: rgb( 210, 49, 129 )">About This Scoop!</h4>
        <div class = "form-control" style = "height: 350px">

      Cashew Ice Cream is a rich, dairy-free frozen dessert made from blended cashews, offering a naturally creamy texture and a 
      subtly nutty, buttery flavor. Cashews, when soaked and pureed, create a silky base that closely mimics the mouthfeel of traditional 
      ice cream without the need for dairy or eggs.
      <br><br>

      The flavor of cashew ice cream is mild and versatile, making it an excellent canvas for both classic and inventive add-ins—like 
      vanilla bean, chocolate chunks, fruit swirls, caramel, or spices. Its richness gives it a satisfying depth, while its clean, 
      plant-based profile appeals to vegans, those with lactose intolerance, or anyone seeking a wholesome, indulgent treat.
      <br><br>

      Smooth, satisfying, and easy to digest, cashew ice cream delivers a luxurious dessert experience with a simple ingredient 
      list and a naturally creamy charm.
      <br><br>

    </div>
  </div>
</div>
</div>
    `);
} );

app.listen( port, () => 
{
    console.log( `Server running at http://localhost:${ port }/` );
} );

// >> Fin~