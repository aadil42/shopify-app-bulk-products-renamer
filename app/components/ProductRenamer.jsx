
import { useState } from "react";
import {AppProvider, FormLayout, Card, Page, Banner} from "@shopify/polaris";
import Input from "./Input";
import Button from "./Button";

const ProductRenamer = () => {

    const [oldTitle, setOldTitle] = useState("");
    const [newTitle, setNewTitle] = useState("");
    const [message, setMessage] = useState(null);
    
    const showMessage = (msg) => {
        setMessage(msg);
        // setTimeout(() => {
        //     setMessage(null);
        // }, 3000);
    }
    const handleUpdate = async () => {

            if (!oldTitle || !newTitle) {
                showMessage("Please fill in both fields!", "warning");
                return;
            }

            try {
            const response = await fetch("/api/rename-product", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ oldTitle, newTitle }),
            });

            const data = await response.json();

            if (data.success) {
                showMessage(`✅ ${data.updatedCount} product(s) updated successfully!`);
            } else {
                showMessage("❌ No products found with that title!");
            }
            } catch (error) {
                showMessage("❌ Something went wrong!");
            }
    };

    return (
        <AppProvider i18={{}}>
            <Page title="Product Renamer">
                <Card>
                    <FormLayout>
                        <Input 
                        label="Old Product Title"
                        value={oldTitle}
                        onChange={setOldTitle}
                        />
                        <Input 
                        label="New Product Title"
                        value={newTitle}
                        onChange={setNewTitle}
                        />
                        <Button 
                        onClick={handleUpdate}
                        />
                        {message && 
                         <Banner 
                            onDismiss={() => setMessage(null)}
                         >
                            {message}
                        </Banner>
                        }
                    </FormLayout>
                </Card>
            </Page>
        </AppProvider>

    )
};

export default ProductRenamer;