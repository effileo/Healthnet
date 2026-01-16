export function NationalLoader() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <div className="relative">
        {/* HealthNet Logo Animation */}
        <div className="w-20 h-20 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        
        {/* Pulse effect */}
        <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-ping" />
      </div>
      
      <div className="mt-8 text-center">
        <h2 className="text-xl font-semibold text-foreground mb-2">
          HealthNet EHR System
        </h2>
        <p className="text-muted-foreground">
          Loading national healthcare platform...
        </p>
        <div className="mt-4 flex items-center justify-center space-x-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
      
      {/* Emergency contact info during load */}
      <div className="mt-12 p-4 bg-muted rounded-lg max-w-md">
        <p className="text-sm text-muted-foreground text-center">
          For immediate medical assistance, contact emergency services at 911
        </p>
      </div>
    </div>
  )
}