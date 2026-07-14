import "../Styles/form.css";
import Modal from "./Modal";
import { useState } from "react";

export default function LoanForm() {
    const [data, setData] = useState({
        name: "",
        phone: "",
        age: "",
        isEmployee: false,
        salary: "",
    });

    const [uiState, setUiState] = useState({
        showModal: false,
        msg: "",
    });

    const isFormInvalid = !(
        data.age.length &&
        data.name.length &&
        data.phone.length &&
        data.salary.length
    );

    function handleSubmit(e) {
        e.preventDefault();

        // validate phone
        if (data.phone.length < 10 || data.phone.length > 12) {
            setUiState({
                ...uiState,
                msg: "phone number format is not correct",
                showModal: true, // Show modal with error
            });
            return;
        }

        // validate age
        if (+data.age < 18 || +data.age > 100) {
            setUiState({
                ...uiState,
                msg: "age is not valid",
                showModal: true, // Show modal with error
            });
            return;
        }

        // submit form data (Success)
        setUiState({
            ...uiState,
            msg: "Form submitted successfully",
            showModal: true,
        });
    }

    return (
        <div className="loan-form">
            {/* 3. Attach the clean handleSubmit function */}
            <form onSubmit={handleSubmit}>
                <h1>Requesting a Loan</h1>
                <hr />
                <label>Name</label>
                <input
                    value={data.name}
                    onChange={(e) => {
                        const cleanedValue = e.target.value.replace(
                            /[^a-zA-Z\s]/g,
                            "",
                        );
                        setData({
                            ...data,
                            name: cleanedValue,
                        });
                    }}
                    type="text"
                    name="Name"
                />

                <label>Phone Number</label>
                <input
                    value={data.phone}
                    onChange={(e) => {
                        const cleanedValue = e.target.value.replace(/\D/g, "");
                        setData({
                            ...data,
                            phone: cleanedValue,
                        });
                    }}
                    type="tel"
                    name="Phone"
                />

                <label>Age</label>
                <input
                    value={data.age}
                    onChange={(e) =>
                        setData({
                            ...data,
                            age: e.target.value,
                            showModal: false,
                        })
                    }
                    type="number"
                    name="Age"
                />

                <label>Are You Employee?</label>
                <input
                    checked={data.isEmployee}
                    onChange={(e) =>
                        setData({ ...data, isEmployee: e.target.checked })
                    }
                    type="checkbox"
                    name="employee"
                />

                <label>Salary</label>
                <select
                    value={data.salary}
                    onChange={(e) =>
                        setData({
                            ...data,
                            salary: e.target.value,
                        })
                    }
                    name="salary"
                >
                    <option value="" disabled>
                        Please choose your salary
                    </option>
                    <option value="lese than 500$">lese than 500$</option>
                    <option value="between 500$ and 2000$">
                        between 500$ and 2000$
                    </option>
                    <option value="above 2000$">above 2000$</option>
                </select>

                <button type="submit" disabled={isFormInvalid}>
                    Submit
                </button>
            </form>

            {/* 4. Render based on showModal */}
            {uiState.showModal && (
                <Modal
                    msg={uiState.msg}
                    closeModal={() =>
                        setUiState({ ...uiState, showModal: false })
                    }
                />
            )}
        </div>
    );
}
