import { Box, Button, CustomModalLayout, FormField, Input, Modal, InputArea } from "@wix/design-system";
import { useState } from "react";

export default function SupportButton() {
    const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);

    return (
        <>
            {/* <Button
                skin="primary"
                label="Support"
                onClick={() => setIsSupportModalOpen(true)}
            >
                Support
            </Button>
            <Modal isOpen={isSupportModalOpen}>
                <CustomModalLayout
                    title="Get Support"
                    subtitle="Please fill out the form below to get support."
                    primaryButtonText="Submit"
                    primaryButtonOnClick={() => setIsSupportModalOpen(false)}
                    secondaryButtonText="Cancel"
                    secondaryButtonOnClick={() => setIsSupportModalOpen(false)}
                    content={
                        <Box direction='vertical' gap={3} paddingBottom='SP4'>
                            <FormField label="Name">
                                <Input
                                    placeholder="Enter your name"
                                />
                            </FormField>
                            <FormField label="Email">
                                <Input
                                    placeholder="Enter your email"
                                />
                            </FormField>
                            <FormField label="Message">
                                <InputArea
                                    placeholder="Enter your message"
                                    minHeight={'100px'}
                                />
                            </FormField>
                        </Box>
                    }
                />
            </Modal> */}
        </>
    )
}