import Link from "next/link";

export default function CommonFooter(){
    return (
        <div>
            <div className="footer d-sm-flex align-items-center justify-content-between border-top bg-white p-3">
                <p className="mb-0">{new Date().getFullYear()} © E Commerce Order Assistant. All Rights Reserved</p>
            </div>
        </div>
    )
}
