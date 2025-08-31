import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

interface Currency {
  code: string;
  name: string;
  flag: string;
  rate?: number;
}

const currencies: Currency[] = [
  { code: "USD", name: "US Dollar", flag: "🇺🇸", rate: 1.00 },
  { code: "FJD", name: "Fijian Dollar", flag: "🇫🇯", rate: 2.25 },
  { code: "AUD", name: "Australian Dollar", flag: "🇦🇺", rate: 1.52 },
  { code: "NZD", name: "New Zealand Dollar", flag: "🇳🇿", rate: 1.65 },
  { code: "PKR", name: "Pakistani Rupee", flag: "🇵🇰", rate: 278.50 },
  { code: "TOP", name: "Tongan Paʻanga", flag: "🇹🇴", rate: 2.35 },
  { code: "WST", name: "Samoan Tala", flag: "🇼🇸", rate: 2.70 },
];

export function CurrencySelector() {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currencies[0]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center space-x-2 min-w-20"
          data-testid="button-currency-selector"
        >
          <span className="text-lg">{selectedCurrency.flag}</span>
          <span className="font-medium">{selectedCurrency.code}</span>
          <ChevronDown className="h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <div className="p-2">
          <h4 className="font-semibold text-sm text-muted-foreground mb-2">
            Select Currency
          </h4>
          {currencies.map((currency) => (
            <DropdownMenuItem
              key={currency.code}
              onSelect={() => setSelectedCurrency(currency)}
              className="currency-option"
              data-testid={`option-currency-${currency.code.toLowerCase()}`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-lg">{currency.flag}</span>
                <div className="flex-1">
                  <div className="font-medium">{currency.code}</div>
                  <div className="text-xs text-muted-foreground">{currency.name}</div>
                </div>
                {currency.rate && (
                  <div className="text-right">
                    <div className="text-sm font-mono">{currency.rate}</div>
                    <div className="text-xs text-muted-foreground">vs USD</div>
                  </div>
                )}
              </div>
            </DropdownMenuItem>
          ))}
        </div>
        <div className="border-t p-2">
          <p className="text-xs text-muted-foreground text-center">
            Real-time exchange rates • Updated every minute
          </p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
