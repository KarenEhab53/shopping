import React, { useEffect, useState } from "react";
import axiosInstance from "../../../api";
import { useParams } from "react-router-dom";
import { IoIosArrowDropdown, IoIosArrowDropup } from "react-icons/io";
import './dropdown.css'
const DropDown = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [openSection, setOpenSection] = useState(null);

    useEffect(() => {
        axiosInstance.get(`/products/${id}`).
            then((res) => setProduct(res.data))
            .catch((err) => console.log("axios error : ", err));

    }, [id])
    const toggleSection = (section) => {
        setOpenSection(openSection === section ? null : section);
    };
    return (
        <div className="dropdown" style={{ padding: "10px 0" }}>
            <div className="dropdown-block">
                <div className="dropdown-header" onClick={() => toggleSection("description")}>
                    <strong>Description</strong> <span>{openSection === "description" ? <IoIosArrowDropup /> : <IoIosArrowDropdown />}</span>
                    
                </div><hr />
                {openSection === "description" && (
                    <div className="dropdown-body">
                        <p>{product.description}</p>
                    </div>
                )}
           </div>

            <div className="dropdown-block">
                <div className="dropdown-header" onClick={() => toggleSection("details")}>
                    <strong>details</strong> <span>{openSection === "details" ? <IoIosArrowDropup /> : <IoIosArrowDropdown />}</span>
                    
                </div><hr />
                {openSection === "details" && (
                    <div className="dropdown-body">
                        <ul>
                            {product.details.map((careItem, idx) => (
                                <li key={idx}>{careItem}</li>
                            ))}
                        </ul>
                    </div>
                )}
</div>
                <div className="dropdown-block">
                    <div className="dropdown-header" onClick={() => toggleSection("composition")}>
                        <strong>Composition</strong> <span>{openSection === "composition" ? <IoIosArrowDropup /> : <IoIosArrowDropdown />}</span>
                        
                    </div><hr />
                </div>

                {openSection === "composition" && (
                    <div className="dropdown-body">
                        
                        <span>Materials: </span><ul>
                            {product.composition.materials.map((material, idx) => (
                                <li key={idx}>{material}</li>
                            ))}
                        </ul>
                        <p><strong>Notes:</strong> {product.composition.notes}</p>
                    </div>
                )}

            <div className="dropdown-block">
                <div className="dropdown-header" onClick={() => toggleSection("model")}>
                    <strong>Model Parameters</strong> <span>{openSection === "model" ? <IoIosArrowDropup /> : <IoIosArrowDropdown />}</span>
                    
                </div><hr />
                {openSection === "model" && (
                    <div className="dropdown-body">
                        <ul>
                            <li>Height: {product.modelParameter.height}</li>
                            <li>Bust: {product.modelParameter.bust}</li>
                            <li>Waist: {product.modelParameter.waist}</li>
                            <li>Hips: {product.modelParameter.hips}</li>
                            <li>Wearing Size: {product.modelParameter.wearingSize}</li>
                        </ul>
                    </div>
                )}
            </div>

            <div className="dropdown-block">
                <div className="dropdown-header" onClick={() => toggleSection("care")}>
                    <strong>Product Care</strong> <span>{openSection === "care" ? <IoIosArrowDropup /> : <IoIosArrowDropdown />}</span>
                    
                </div><hr />
                {openSection === "care" && (
                    <div className="dropdown-body">
                        <ul>
                            {product.productCare.map((careItem, idx) => (
                                <li key={idx}>{careItem}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>

    )
};

export default DropDown;
