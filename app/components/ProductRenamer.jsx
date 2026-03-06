
import { useState } from "react";
import {AppProvider, FormLayout, Card, Page, Banner} from "@shopify/polaris";
import Input from "./Input";
import Button from "./Button";

const ProductRenamer = () => {

    const [oldTitle, setOldTitle] = useState("");
    const [newTitle, setNewTitle] = useState("");
    const [message, setMessage] = useState(null);
    const [msgTone, setMsgTone] = useState("");

    const showMessage = (msg, tone) => {
        setMessage(msg);
        setMsgTone(tone);
        setTimeout(() => {
            setMessage(null);
        }, 5000);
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
                console.log('this is success');
                showMessage(`✅ ${data.updatedCount} product(s) updated successfully!`, "success");
            } else {
                console.log('this is success not 1');
                showMessage("❌ No products found with that title!", "warning");
            }
            } catch (error) {
                console.log('this is success not 2');
                showMessage("❌ Something went wrong!", "warning");
            }
    };

    return (
        <AppProvider i18n={{}}>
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
                         <s-banner 
                            heading="Message"
                            tone={msgTone}
                         >
                            {message}
                        </s-banner>
                        }
                    </FormLayout>
                </Card>
            </Page>
        </AppProvider>

    )
};

export default ProductRenamer;