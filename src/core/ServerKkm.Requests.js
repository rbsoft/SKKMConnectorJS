import { CheckbaseParameters } from "../data/contracts/CheckbaseParameters.js";
import { CheckParameters } from "../data/contracts/CheckParameters.js";
import { Correction120Parameters } from "../data/contracts/Correction120Parameters.js";
import { Correction105Parameters } from "../data/contracts/Correction105Parameters.js";
import { DocumentParameters } from "../data/contracts/DocumentParameters.js";
import { CashdrawParameters } from "../data/contracts/CashdrawParameters.js";
import { ApiPosition } from "../data/contracts/ApiPosition.js";
import { CheckTemplateRequest, CheckTemplateDocumentRequest } from "../data/contracts/AdminContracts.js";
import { SlipTextParser } from "../data/SlipTextParser.js";
import { Cashier } from "../dto/Cashier.js";
import { Customer } from "../dto/Customer.js";
import { UserAttribute } from "../dto/UserAttribute.js";
import { OperationalAttribute } from "../dto/OperationalAttribute.js";
import { Agent } from "../dto/positions/Agent.js";
import { Vendor } from "../dto/positions/Vendor.js";
import { Payments } from "../dto/Payments.js";
import { FiscalLine } from "../dto/positions/FiscalLine.js";
import { TextLine } from "../dto/positions/TextLine.js";
import { BarcodeLine } from "../dto/positions/BarcodeLine.js";
import { SeparatorLine } from "../dto/positions/SeparatorLine.js";
import { PictureLine } from "../dto/positions/PictureLine.js";
import { CorrectionData } from "../dto/CorrectionData.js";
import { Correction105Taxes } from "../dto/Correction105Taxes.js";
import { CheckTemplateParameters } from "../dto/templates/CheckTemplateParameters.js";

function toApi(position) {
    if (position instanceof FiscalLine) {
        const api = new ApiPosition();
        api.FiscalString = position;
        return api;
    }
    if (position instanceof TextLine) {
        return textToApi(position);
    }
    if (position instanceof BarcodeLine) {
        const api = new ApiPosition();
        api.Barcode = position;
        return api;
    }
    if (position instanceof SeparatorLine) {
        const api = new ApiPosition();
        api.SeparatorLine = position;
        return api;
    }
    if (position instanceof PictureLine) {
        const api = new ApiPosition();
        api.Picture = position;
        return api;
    }
    throw new Error(`Неизвестный тип позиции «${position.constructor.name}». ` +
        "Допустимы FiscalLine, TextLine, BarcodeLine, SeparatorLine, PictureLine.");
}
function textToApi(text) {
    const parsed = SlipTextParser.parseLine(text.Text, text.Font, text.Alignment);
    const api = new ApiPosition();
    if (parsed.TextString !== undefined)
        api.TextString = parsed.TextString;
    if (parsed.Barcode !== undefined)
        api.Barcode = parsed.Barcode;
    if (parsed.SeparatorLine !== undefined)
        api.SeparatorLine = parsed.SeparatorLine;
    if (parsed.Picture !== undefined)
        api.Picture = parsed.Picture;
    return api;
}
/** Список позиций (любой, не только текущего чека) в модель запроса.*/
function toApiPositions(positions) {
    if (!positions)
        return [];
    return positions.map((position) => toApi(position));
}
export function WithRequests(Base) {
    return class extends Base {
        fillBase(check) {
            check.DeviceName = this.DeviceName;
            if (this.Cashier !== undefined)
                check.Cashier = this.Cashier;
        }
        checkBase() {
            const check = new CheckbaseParameters();
            this.fillBase(check);
            return check;
        }
        checkBody() {
            const check = new CheckParameters();
            this.fillCheck(check);
            return check;
        }
        correction120Body() {
            const check = new Correction120Parameters();
            if (this.CorrectionData !== undefined)
                check.CorrectionData = this.CorrectionData;
            this.fillCheck(check);
            return check;
        }
        fillCheck(check) {
            this.fillBase(check);
            check.PaymentType = this.PaymentType;
            check.TaxVariant = this.TaxVariant;
            if (this.Customer !== undefined)
                check.Customer = this.Customer;
            check.SenderEmail = this.SenderEmail;
            check.SaleAddress = this.SaleAddress;
            check.SaleLocation = this.SaleLocation;
            if (this.AgentSign !== undefined)
                check.AgentSign = this.AgentSign;
            if (this.Agent !== undefined)
                check.AgentData = this.Agent;
            if (this.Vendor !== undefined)
                check.Vendor = this.Vendor;
            check.Positions = this.buildPositions();
            check.Sum = this.calcPositionsSum();
            check.Payments = this.Payments;
            if (this.ElectronicPayments.length > 0) {
                check.ElectronicPaymentInfo = this.ElectronicPayments;
            }
            check.TextBefore = this.TextBefore;
            check.TextAfter = this.TextAfter;
            check.Electronically = this.Electronically;
            if (this.OperationalAttribute !== undefined)
                check.OperationalAttribute = this.OperationalAttribute;
            if (this.IndustryAttribute !== undefined)
                check.IndustryAttribute = this.IndustryAttribute;
            if (this.UserAttribute !== undefined)
                check.UserAttribute = this.UserAttribute;
            if (this.TimeZone !== undefined)
                check.TimeZone = this.TimeZone;
            if (this.OperationOnline) {
                check.OperationOnline = true;
            }
            check.AdditionalAttribute = this.AdditionalAttribute;
        }
        correction105Body() {
            const taxes = this.Correction105Taxes;
            const check = new Correction105Parameters();
            if (this.CorrectionData !== undefined)
                check.CorrectionData = this.CorrectionData;
            check.PaymentType = this.PaymentType;
            check.TaxVariant = this.TaxVariant;
            check.Payments = this.Payments;
            if (taxes?.SumTaxNone !== undefined)
                check.SumTaxNone = taxes.SumTaxNone;
            if (taxes?.SumTax0 !== undefined)
                check.SumTax0 = taxes.SumTax0;
            if (taxes?.SumTax5 !== undefined)
                check.SumTax5 = taxes.SumTax5;
            if (taxes?.SumTax7 !== undefined)
                check.SumTax7 = taxes.SumTax7;
            if (taxes?.SumTax10 !== undefined)
                check.SumTax10 = taxes.SumTax10;
            if (taxes?.SumTax105 !== undefined)
                check.SumTax105 = taxes.SumTax105;
            if (taxes?.SumTax107 !== undefined)
                check.SumTax107 = taxes.SumTax107;
            if (taxes?.SumTax110 !== undefined)
                check.SumTax110 = taxes.SumTax110;
            if (taxes?.SumTax118 !== undefined)
                check.SumTax118 = taxes.SumTax118;
            if (taxes?.SumTax18 !== undefined)
                check.SumTax18 = taxes.SumTax18;
            if (taxes?.SumTax20 !== undefined)
                check.SumTax20 = taxes.SumTax20;
            if (taxes?.SumTax120 !== undefined)
                check.SumTax120 = taxes.SumTax120;
            if (taxes?.SumTax22 !== undefined)
                check.SumTax22 = taxes.SumTax22;
            if (taxes?.SumTax122 !== undefined)
                check.SumTax122 = taxes.SumTax122;
            check.AdditionalAttribute = this.AdditionalAttribute;
            this.fillBase(check);
            return check;
        }
        slipBody() {
            const check = new DocumentParameters();
            check.Positions = SlipTextParser.parse(this.TextForPrint);
            this.fillBase(check);
            return check;
        }
        cashBody() {
            const check = new CashdrawParameters();
            check.Sum = this.CashAmount;
            this.fillBase(check);
            return check;
        }
        buildPositions() {
            return toApiPositions(this.Positions);
        }
        calcPositionsSum() {
            return this.Positions
                .filter((p) => p instanceof FiscalLine)
                .reduce((total, line) => total + (line.SumWithDiscount ?? 0), 0);
        }
        /** Тело POST/PUT checkTemplate: позиции в обёртке FiscalString, как у печати чека. */
        checkTemplateBody() {
            const source = this.CheckTemplateParameters ?? new CheckTemplateParameters();
            const document = source.Document;
            const request = new CheckTemplateRequest();
            request.Name = source.Name;
            if (document !== undefined) {
                const docRequest = new CheckTemplateDocumentRequest();
                docRequest.PaymentType = document.PaymentType;
                docRequest.TaxVariant = document.TaxVariant;
                if (document.Customer !== undefined)
                    docRequest.Customer = document.Customer;
                if (document.SenderEmail)
                    docRequest.SenderEmail = document.SenderEmail;
                if (document.SaleAddress)
                    docRequest.SaleAddress = document.SaleAddress;
                if (document.SaleLocation)
                    docRequest.SaleLocation = document.SaleLocation;
                docRequest.Positions = toApiPositions(document.Positions.length > 0 ? document.Positions : this.Positions);
                if (document.Payments !== undefined)
                    docRequest.Payments = document.Payments;
                if (document.ElectronicPayments.length > 0) {
                    docRequest.ElectronicPaymentInfo = document.ElectronicPayments;
                }
                docRequest.Electronically = document.Electronically;
                if (document.OperationalAttribute !== undefined) {
                    docRequest.OperationalAttribute = document.OperationalAttribute;
                }
                if (document.IndustryAttribute !== undefined)
                    docRequest.IndustryAttribute = document.IndustryAttribute;
                if (document.UserAttribute !== undefined)
                    docRequest.UserAttribute = document.UserAttribute;
                if (document.TimeZone !== undefined)
                    docRequest.TimeZone = document.TimeZone;
                docRequest.OperationOnline = document.OperationOnline;
                if (document.AdditionalAttribute)
                    docRequest.AdditionalAttribute = document.AdditionalAttribute;
                if (document.CorrectionData !== undefined)
                    docRequest.CorrectionData = document.CorrectionData;
                request.Document = docRequest;
            }
            return request;
        }
    };
}
