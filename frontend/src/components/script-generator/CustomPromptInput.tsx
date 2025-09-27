import { Card, CardContent, CardDescription, CardHeader, CardTitle, Label, Textarea, Badge } from '@/components/common'

interface CustomPromptInputProps {
  value: string
  onChange: (value: string) => void
  maxLength?: number
}

const promptSuggestions = [
  "Include specific examples and case studies",
  "Add emotional storytelling elements",
  "Focus on practical, actionable advice",
  "Include data and statistics",
  "Add humor and entertainment value",
  "Target beginner-level audience",
  "Include expert interviews or quotes"
]

export function CustomPromptInput({ value, onChange, maxLength = 500 }: CustomPromptInputProps) {
  const remainingChars = maxLength - value.length

  return (
    <Card>
      <CardHeader>
        <CardTitle>Custom Prompt</CardTitle>
        <CardDescription>
          Add specific details or requirements for your script
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
         <Textarea
            id="custom-prompt"
            placeholder="Add specific details, tone preferences, or special requirements..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={4}
            maxLength={maxLength}
          />
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <span>Add specific instructions to customize your script</span>
            <span className={remainingChars < 50 ? "text-destructive" : ""}>
              {remainingChars} characters remaining
            </span>
          </div>
        </div>

        <div>
          <Label className="text-sm font-medium mb-2 block">Quick Suggestions</Label>
          <div className="flex flex-wrap gap-2">
            {promptSuggestions.map((suggestion, index) => (
              <Badge
                key={index}
                variant="outline"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                onClick={() => {
                  if (value) {
                    onChange(value + ". " + suggestion)
                  } else {
                    onChange(suggestion)
                  }
                }}
              >
                {suggestion}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}