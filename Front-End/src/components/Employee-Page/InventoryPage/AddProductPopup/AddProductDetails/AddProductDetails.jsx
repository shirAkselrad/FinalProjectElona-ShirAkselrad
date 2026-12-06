//AddProductDetails.jsx
//responsible for displaying the add and edit product details form.

import styles from "./addProductDetails.module.css";
import InputField from "../../../../General/InputField/InputField.jsx";
import InputLabel from "../../../../General/InputLabel/InputLabel.jsx";
import GeneralBtn from "../../../../General/GeneralBtn/GeneralBtn.jsx";
import CheckBoxField from "../../../../General/CheckBoxField/CheckBoxField.jsx";
import GeneralSelection from "../../../../General/GeneralSelection/GeneralSelection.jsx";
import TextAreaField from "../../../../General/TextAreaField/TextAreaField.jsx";
import ColorsCheckBoxList from "../../../../General/Colors/ColorsCheckBoxList/ColorsCheckBoxList.jsx";
import { countries } from "../../../../../data/countries.js";
import { colors } from "../../../../../data/colors.js";
import useAddProductDetails from "./useAddProductDetails.js";

function AddProductDetails({
  savedDetails,
  onNext,
  isManager = false,
  isEdit = false,
  originalProduct,
}) {
  const {
    form,
    categories,
    selectedCategory,
    priceBeforeVat,
    salesSettings,
    handleNext,
  } = useAddProductDetails({
    savedDetails,
    onNext,
    isManager,
    isEdit,
    originalProduct,
  });

  const { details, errors } = form;

  return (
    <div className={styles.container}>
      <h2>{isEdit ? "Edit Product" : "Add Product"}</h2>

      <form className={styles.form}>
        <div className={styles.sections}>
          <div className={styles.column}>
            {/*basic product information*/}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>01 — Basic Information</h3>

              <div className={styles.sectionFields}>
                <InputField
                  value={details.name}
                  label="Product Name"
                  placeholder="Enter product name"
                  error={errors.name}
                  onChange={(e) => form.handleProductNameChange(e.target.value)}
                  onBlur={(e) => form.handleProductNameChange(e.target.value)}
                />

                <InputField
                  label="Product ID"
                  value={details.product_id}
                  placeholder="Enter product ID"
                  error={errors.product_id}
                  onChange={(e) => form.handleProductIdChange(e.target.value)}
                  onBlur={(e) => form.handleProductIdChange(e.target.value)}
                  disabled={isEdit}
                />

                <div>
                  <InputLabel text="Category" />

                  <GeneralSelection
                    value={details.category}
                    options={[
                      "None",
                      ...categories.map((category) => category.name),
                    ]}
                    error={errors.category}
                    onChange={(e) =>
                      form.handleProductCategoryChange(e.target.value)
                    }
                  />

                  <div>
                    <InputLabel text="Type" />

                    <GeneralSelection
                      value={details.type}
                      options={[
                        "None",
                        ...(selectedCategory?.types ?? []).map(
                          (type) => type.name,
                        ),
                      ]}
                      error={errors.type}
                      disabled={!selectedCategory}
                      onChange={(e) =>
                        form.handleProductTypeChange(e.target.value)
                      }
                    />
                  </div>
                </div>

                <div>
                  <InputLabel text="Country of Origin" />

                  <GeneralSelection
                    value={details.country_origin}
                    options={countries}
                    error={errors.country_origin}
                    onChange={(e) =>
                      form.handleProductCountryChange(e.target.value)
                    }
                  />
                </div>
              </div>
            </section>

            {/*product prices and quantity*/}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>03 — Pricing & Quantity</h3>

              <div className={styles.pricingGrid}>
                <InputField
                  label="Cost Price"
                  value={details.cost_price}
                  placeholder="0.00"
                  type="number"
                  step="0.01"
                  error={errors.cost_price}
                  onChange={(e) =>
                    form.handleProductCostPriceChange(e.target.value)
                  }
                  onBlur={(e) =>
                    form.handleProductCostPriceChange(e.target.value)
                  }
                />

                <InputField
                  label="Price (Including VAT)"
                  value={details.price}
                  placeholder="0.00"
                  type="number"
                  step="0.01"
                  error={errors.price}
                  onChange={(e) =>
                    form.handleProductPriceChange(e.target.value)
                  }
                  onBlur={(e) => form.handleProductPriceChange(e.target.value)}
                />

                <div className={styles.calculatedPrice}>
                  <InputField
                    label="Price Before VAT"
                    value={priceBeforeVat}
                    placeholder="Automatically calculated"
                    type="text"
                    disabled
                  />
                </div>

                <InputField
                  label="Discount (Percents)"
                  value={details.discount ?? 0}
                  placeholder="0"
                  type="number"
                  inputMode="numeric"
                  error={errors.discount}
                  onFocus={(e) => e.target.select()}
                  onChange={(e) =>
                    form.handleProductDiscountChange(e.target.value)
                  }
                  onBlur={(e) =>
                    form.handleProductDiscountChange(e.target.value)
                  }
                />

                <InputField
                  label="Quantity"
                  value={details.quantity}
                  placeholder="0"
                  type="number"
                  error={errors.quantity}
                  onChange={(e) =>
                    form.handleProductQuantityChange(e.target.value)
                  }
                  onBlur={(e) =>
                    form.handleProductQuantityChange(e.target.value)
                  }
                />
              </div>
            </section>
          </div>

          {/*product characteristics*/}
          <div className={styles.column}>
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>
                02 — Product Characteristics
              </h3>

              <div className={styles.sectionFields}>
                <div>
                  <InputLabel text="Product's colors" />

                  <ColorsCheckBoxList
                    colors={colors}
                    selectedColors={details.colors}
                    onChange={form.handleColorsChange}
                    error={errors.colors}
                  />
                </div>

                <div className={styles.description}>
                  <TextAreaField
                    label="Description"
                    placeholder="Enter product description"
                    value={details.description}
                    onChange={(e) =>
                      form.handleProductDescriptionChange(e.target.value)
                    }
                    maxLength={500}
                    error={errors.description}
                  />
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className={styles.monitoringSections}>
          {/*product sales monitoring*/}
          <section className={`${styles.section} ${styles.salesSection}`}>
            <h3 className={styles.sectionTitle}>04 — Sales Monitoring</h3>

            <p className={styles.salesDescription}>
              Sales targets are automatically calculated based on the selected
              product type.
            </p>

            <div className={styles.sectionFields}>
              <InputField
                label="Minimum Sales"
                placeholder="Automatically calculated"
                type="text"
                value={salesSettings.minSales}
                disabled
              />

              <InputField
                label="Sales Check Date"
                placeholder="Automatically calculated"
                type="text"
                value={salesSettings.salesCheckDate}
                disabled
              />
            </div>
          </section>

          {/*product restock settings*/}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>05 — Restock Settings</h3>

            <div className={styles.restockSection}>
              <div className={styles.checkboxField}>
                <InputLabel text="Restock Reminder" />

                <CheckBoxField
                  text="Required"
                  checked={details.restock_required}
                  onChange={(e) =>
                    form.handleRestockRequiredChange(e.target.checked)
                  }
                />
              </div>

              <div
                className={`${styles.minStockField} ${
                  !details.restock_required ? styles.hiddenField : ""
                }`}
              >
                <InputField
                  label="Minimum Stock"
                  value={details.min_stock}
                  placeholder="0"
                  type="number"
                  error={
                    details.restock_required ? errors.min_stock : undefined
                  }
                  onChange={(e) =>
                    form.handleProductMinStockChange(e.target.value)
                  }
                  onBlur={(e) =>
                    form.handleProductMinStockChange(e.target.value)
                  }
                />
              </div>
            </div>
          </section>
        </div>

        {/*continue to the next step*/}
        <GeneralBtn
          text="NEXT"
          type="button"
          className={styles.addBtn}
          disabled={!form.checkInputDetailsValidation()}
          onClick={handleNext}
        />
      </form>
    </div>
  );
}

export default AddProductDetails;
