import React, { useState } from "react";
import { message } from "antd";
import { ModalView } from "@components/Modal/ModelType";
import Input from "@components/Input";
// import AppScrollbar from "@crema/components/AppScrollbar";

interface AddIncomeFormProps {
    isEditMode?: boolean;
    initialValues?: any;
    onCancel: () => void;
    onSubmit: (values: any) => void;
}

const AddIncomeForm: React.FC<AddIncomeFormProps> = ({ isEditMode, initialValues, onCancel, onSubmit }) => {
    const [formValues, setFormValues] = useState(initialValues || {
        incomeTitle: '',
        account: '',
        catagory: '',
        amount: '',
        recivedAD: '',
        recivedBS: '',
        paymentMethod: '',
        payerName: '',
        attachments: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormValues({ ...formValues, [name]: value });
    };


    const handleFormSubmit = () => {
        if (Object.values(formValues).some((value) => !value)) {
            message.error("Please fill all fields.");
            return;
        }
        onSubmit(formValues);
        onCancel();
    };

    return (
        <ModalView
            open
            titleContent={isEditMode ? "Edit Income" : "Add Income"}
            content={
                <div className=" grid grid-cols-2 gap-2">
                    {Object.keys(formValues).map((key) => (
                        <Input
                            key={key}
                            name={key}
                            type="text"
                            placeholder={`Enter ${key}`}
                            value={formValues[key]}
                            onChange={handleInputChange}
                        />
                    ))}
                </div>
            }
            cancelFn={onCancel}
            buttons={[
                {
                    label: 'Cancel',
                    onClick: onCancel,
                    type: 'secondary',
                },
                {
                    label: isEditMode ? 'Update' : 'Add',
                    onClick: handleFormSubmit,
                    type: 'primary',
                },
            ]}
        />
    );
};

export default AddIncomeForm;
