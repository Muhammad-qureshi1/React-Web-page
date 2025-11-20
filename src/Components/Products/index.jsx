import React from "react";
import image5 from "./images/product1.png";
import image2 from './images/product2.png';
import image3 from './images/product3.png';
import image4 from './images/product4.png';
import image1 from './images/product5.png';
import image6 from './images/product6.png';
import image7 from './images/product7.png';
import image8 from './images/product8.png';
import image9 from './images/product9.png';
import image10 from './images/product10.png';
import image11 from './images/product11.png';
import image12 from './images/product12.png';
import "./style.css";
import Button from "../Buttons";

export default function ProductSection() {
  return (
    <div className="productSection">
        <h1>Our Products</h1>
        <div className="products">
        {/* Product 1 */}
      <div className="product">
        <img src={image1} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
        <Button name="Buy Now" />

      </div>
        {/* Product 2 */}
      <div className="product">
        <img src={image2} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
        <Button name="Buy Now" />
      </div>
      {/* Product 3 */}
      <div className="product">
        <img src={image3} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
        <Button name="Buy Now"/>
      </div>
      {/* Product 4 */}
      <div className="product">
        <img src={image4} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
         <Button name="Buy Now"/>
      </div>
      {/* Product 5 */}
      <div className="product">
        <img src={image5} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
        <Button name="Buy Now"/>
      </div>
      {/* Product 6 */}
      <div className="product">
        <img src={image6} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
         <Button name="Buy Now"/>
      </div>
      {/* Product 7 */}
      <div className="product">
        <img src={image7} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
         <Button name="Buy Now"/>
      </div>
      {/* Product 8 */}
      <div className="product">
        <img src={image8} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
         <Button name="Buy Now"/>
      </div>
      {/* Product 9 */}
      <div className="product">
        <img src={image9} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
         <Button name="Buy Now"/>
      </div>
      {/* Product 10 */}
      <div className="product">
        <img src={image10} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
         <Button name="Buy Now"/>
      </div>
      {/* Product 11 */}
      <div className="product">
        <img src={image11} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
         <Button name="Buy Now"/>
      </div>
      {/* Product 12 */}
      <div className="product">
        <img src={image12} alt="logo" /><hr />
        <div>Black Sweater</div>
        <div>1 Colors | Regular Fit</div>
        <p><del>Rs. 999 PKR </del>Rs. 6,99 PKR Rs</p>
         <Button name="Buy Now"/>
      </div>
    </div>
    </div>
  );
}
