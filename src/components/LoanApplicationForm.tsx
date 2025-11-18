import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, XCircle, FileText, User, DollarSign, TrendingUp, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
interface LoanApplicationData {
  applicantName: string;
  loanAmount: string;
  creditScore: string;
  riskFactor: string;
  reviewerComments: string;
}
interface UiPathTaskData {
  data?: LoanApplicationData;
  baseUrl?: string;
  orgName?: string;
  tenantName?: string;
  token?: string;
  newToken?: string;
}
// UiPath SDK integration
const uiPathSDK = {
  taskEvents: {
    getTaskDetailsFromActionCenter: (callback: (data: UiPathTaskData) => void) => {
      // Listen for messages from UiPath Action Center
      const handleMessage = (event: MessageEvent) => {
        if (event.origin !== window.location.origin && !event.origin.includes('uipath.com')) {
          return;
        }
        try {
          const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
          if (data.type === 'TASK_DATA') {
            callback(data);
          }
        } catch (error) {
          console.warn('Failed to parse UiPath message:', error);
        }
      };
      window.addEventListener('message', handleMessage);
      return () => window.removeEventListener('message', handleMessage);
    },
    initializeInActionCenter: () => {
      // Signal to Action Center that the form is ready
      if (window.parent !== window) {
        window.parent.postMessage({ type: 'FORM_READY' }, '*');
      }
    },
    dataChanged: (data: LoanApplicationData) => {
      // Notify Action Center of data changes
      if (window.parent !== window) {
        window.parent.postMessage({ 
          type: 'DATA_CHANGED', 
          data 
        }, '*');
      }
    },
    completeTask: (outcome: string, data: LoanApplicationData) => {
      // Complete the task with the specified outcome
      if (window.parent !== window) {
        window.parent.postMessage({ 
          type: 'TASK_COMPLETE', 
          outcome, 
          data 
        }, '*');
      }
      toast.success(`Application ${outcome.toLowerCase()}ed successfully!`, {
        description: `Applicant: ${data.applicantName}`,
      });
    }
  },
  updateToken: (token: string) => {
    console.log('Token updated:', token.substring(0, 10) + '...');
  }
};
export default function LoanApplicationForm() {
  const [formData, setFormData] = useState<LoanApplicationData>({
    applicantName: '',
    loanAmount: '',
    creditScore: '',
    riskFactor: '',
    reviewerComments: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  // Initialize UiPath integration
  useEffect(() => {
    const cleanup = uiPathSDK.taskEvents.getTaskDetailsFromActionCenter((data) => {
      console.log('Received data from Action Center:', data);
      if (data.data) {
        setFormData(data.data);
      }
      if (data.baseUrl && data.orgName && data.tenantName && data.token) {
        console.log('UiPath SDK initialized with runtime config');
      }
      if (data.newToken) {
        uiPathSDK.updateToken(data.newToken);
      }
      setIsInitialized(true);
    });
    uiPathSDK.taskEvents.initializeInActionCenter();
    // Set initialized after a short delay if no Action Center response
    const timer = setTimeout(() => {
      setIsInitialized(true);
    }, 1000);
    return () => {
      cleanup?.();
      clearTimeout(timer);
    };
  }, []);
  const handleInputChange = useCallback((field: keyof LoanApplicationData, value: string) => {
    const updatedData = {
      ...formData,
      [field]: value
    };
    setFormData(updatedData);
    uiPathSDK.taskEvents.dataChanged(updatedData);
  }, [formData]);
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent decimal point and 'e' in Risk Factor field
    if (e.currentTarget.name === 'riskFactor' && (e.key === '.' || e.key === 'e' || e.key === 'E')) {
      e.preventDefault();
    }
  }, []);
  const handleApprove = useCallback(async () => {
    if (!formData.riskFactor) {
      toast.error('Risk Factor is required');
      return;
    }
    setIsLoading(true);
    try {
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      uiPathSDK.taskEvents.completeTask('Accept', formData);
    } catch (error) {
      toast.error('Failed to approve application');
      console.error('Approval error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [formData]);
  const handleReject = useCallback(async () => {
    if (!formData.riskFactor) {
      toast.error('Risk Factor is required');
      return;
    }
    setIsLoading(true);
    try {
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      uiPathSDK.taskEvents.completeTask('Reject', formData);
    } catch (error) {
      toast.error('Failed to reject application');
      console.error('Rejection error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [formData]);
  const isFormValid = formData.riskFactor.trim() !== '';
  const riskLevel = formData.riskFactor ? parseInt(formData.riskFactor) : 0;
  const getRiskBadge = () => {
    if (riskLevel <= 3) return { label: 'Low Risk', variant: 'default' as const, color: 'bg-green-100 text-green-800' };
    if (riskLevel <= 6) return { label: 'Medium Risk', variant: 'secondary' as const, color: 'bg-yellow-100 text-yellow-800' };
    return { label: 'High Risk', variant: 'destructive' as const, color: 'bg-red-100 text-red-800' };
  };
  if (!isInitialized) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="text-muted-foreground">Initializing UiPath Action Center...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12">
        <Card className="glass-effect shadow-2xl border-0">
          <CardHeader className="space-y-6 pb-8">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-2xl uipath-gradient flex items-center justify-center shadow-lg">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div className="space-y-2">
                <CardTitle className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                  Loan Application Review
                </CardTitle>
                <p className="text-muted-foreground text-lg">
                  Review and process loan applications with UiPath Action Center
                </p>
              </div>
            </div>
            <Separator />
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Applicant Information */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <User className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-semibold">Applicant Information</h3>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="applicantName" className="text-sm font-medium">
                      Applicant Name
                    </Label>
                    <Input
                      id="applicantName"
                      name="applicantName"
                      value={formData.applicantName}
                      onChange={(e) => handleInputChange('applicantName', e.target.value)}
                      placeholder="Enter applicant name"
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="loanAmount" className="text-sm font-medium flex items-center space-x-2">
                      <DollarSign className="w-4 h-4" />
                      <span>Loan Amount</span>
                    </Label>
                    <Input
                      id="loanAmount"
                      name="loanAmount"
                      type="number"
                      value={formData.loanAmount}
                      onChange={(e) => handleInputChange('loanAmount', e.target.value)}
                      placeholder="Enter loan amount"
                      step="0.01"
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="creditScore" className="text-sm font-medium">
                      Credit Score
                    </Label>
                    <Input
                      id="creditScore"
                      name="creditScore"
                      type="number"
                      value={formData.creditScore}
                      onChange={(e) => handleInputChange('creditScore', e.target.value)}
                      placeholder="Enter credit score"
                      step="0.01"
                      className="h-12"
                    />
                  </div>
                </div>
              </div>
              {/* Risk Assessment */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-semibold">Risk Assessment</h3>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="riskFactor" className="text-sm font-medium flex items-center space-x-2">
                      <span>Risk Factor</span>
                      <span className="text-red-500">*</span>
                    </Label>
                    <div className="space-y-3">
                      <Input
                        id="riskFactor"
                        name="riskFactor"
                        type="number"
                        value={formData.riskFactor}
                        onChange={(e) => handleInputChange('riskFactor', e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Enter risk factor (1-10)"
                        step="1"
                        min="1"
                        max="10"
                        required
                        className="h-12"
                      />
                      {formData.riskFactor && (
                        <Badge className={cn("text-sm font-medium", getRiskBadge().color)}>
                          {getRiskBadge().label}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reviewerComments" className="text-sm font-medium flex items-center space-x-2">
                      <MessageSquare className="w-4 h-4" />
                      <span>Reviewer Comments</span>
                    </Label>
                    <Textarea
                      id="reviewerComments"
                      name="reviewerComments"
                      value={formData.reviewerComments}
                      onChange={(e) => handleInputChange('reviewerComments', e.target.value)}
                      placeholder="Enter reviewer comments and recommendations"
                      rows={6}
                      className="resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
            <Separator />
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={handleApprove}
                disabled={!isFormValid || isLoading}
                className="flex-1 h-14 text-lg font-semibold bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                {isLoading ? 'Processing...' : 'Approve Application'}
              </Button>
              <Button
                onClick={handleReject}
                disabled={!isFormValid || isLoading}
                variant="destructive"
                className="flex-1 h-14 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <XCircle className="w-5 h-5 mr-2" />
                {isLoading ? 'Processing...' : 'Reject Application'}
              </Button>
            </div>
            {!isFormValid && (
              <div className="text-center text-sm text-muted-foreground bg-muted/50 rounded-lg p-4">
                Please fill in the Risk Factor to enable approval/rejection actions
              </div>
            )}
          </CardContent>
        </Card>
        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground">
          © Powered by UiPath
        </div>
      </div>
    </div>
  );
}