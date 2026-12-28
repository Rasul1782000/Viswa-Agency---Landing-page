using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ApplicationModels;

namespace ViswaAgency.Api.Routing;

/// <summary>
/// Applies the shared <c>api/v1</c> prefix to every API controller so individual
/// controllers only declare their resource segment (e.g. <c>[Route("services")]</c>).
/// </summary>
public sealed class ApiRoutePrefixConvention : IApplicationModelConvention
{
    private readonly AttributeRouteModel _prefix = new(new RouteAttribute("api/v1"));

    public void Apply(ApplicationModel application)
    {
        foreach (var controller in application.Controllers)
        {
            if (!controller.Attributes.OfType<ApiControllerAttribute>().Any())
            {
                continue;
            }

            foreach (var selector in controller.Selectors)
            {
                selector.AttributeRouteModel = selector.AttributeRouteModel is null
                    ? _prefix
                    : AttributeRouteModel.CombineAttributeRouteModel(_prefix, selector.AttributeRouteModel);
            }
        }
    }
}
